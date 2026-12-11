process.env.JWT_SECRET = "test-secret-for-node-test-only-0123456789";

const test = require("node:test");
const assert = require("node:assert/strict");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../backend/models/User");
const Interview = require("../backend/models/interview");
const authController = require("../backend/controllers/authController");
const interviewController = require("../backend/controllers/interviewController");
const {
  assertJwtConfig,
  signToken,
  verifyToken,
  protect
} = require("../backend/middleware/auth");

const USER_A = "507f1f77bcf86cd799439011";
const USER_B = "507f1f77bcf86cd799439022";

let storedUser = null;
let createCalls = [];
let findQueries = [];
let capturedLogs = [];
let interviewDbShouldFail = false;

const originalFindOne = User.findOne;
const originalUserCreate = User.create;
const originalInterviewCreate = Interview.create;
const originalInterviewFind = Interview.find;
const originalConsoleError = console.error;

User.findOne = () => {
  const promise = Promise.resolve(storedUser);
  promise.select = () => Promise.resolve(storedUser);
  return promise;
};

User.create = async (data) => {
  createCalls.push(data);
  return { _id: USER_A, ...data };
};

Interview.create = async (data) => {
  createCalls.push(data);
  if (interviewDbShouldFail) {
    const error = new Error("SECRET_DB_DETAIL");
    error.name = "MongoNetworkError";
    error.code = 89;
    throw error;
  }
  return { _id: "mock-interview-id", ...data };
};

Interview.find = (query) => {
  findQueries.push(query);
  if (interviewDbShouldFail) {
    const error = new Error("SECRET_DB_DETAIL");
    error.name = "MongoNetworkError";
    error.code = 89;
    throw error;
  }
  return { sort: async () => [] };
};

console.error = (...args) => {
  capturedLogs.push(args);
};

function resetState() {
  storedUser = null;
  createCalls = [];
  findQueries = [];
  capturedLogs = [];
  interviewDbShouldFail = false;
  process.env.JWT_SECRET = "test-secret-for-node-test-only-0123456789";
}

function mockRequest(overrides = {}) {
  return {
    body: {},
    params: {},
    headers: {},
    get(name) {
      return this.headers[String(name).toLowerCase()];
    },
    ...overrides
  };
}

function mockResponse() {
  return {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

test.after(() => {
  User.findOne = originalFindOne;
  User.create = originalUserCreate;
  Interview.create = originalInterviewCreate;
  Interview.find = originalInterviewFind;
  console.error = originalConsoleError;
});

test("register creates a normalized hashed user and returns a token", async () => {
  resetState();
  storedUser = null;

  const res = mockResponse();
  await authController.registerUser(
    mockRequest({
      body: {
        name: "  Alice A  ",
        email: "  ALICE@Example.COM ",
        password: "ValidPass123"
      }
    }),
    res
  );

  assert.equal(res.statusCode, 201);
  assert.equal(res.body.message, "Registration successful");
  assert.equal(res.body.user.email, "alice@example.com");
  assert.equal(createCalls.length, 1);
  assert.equal(createCalls[0].name, "Alice A");
  assert.equal(createCalls[0].email, "alice@example.com");
  assert.notEqual(createCalls[0].password, "ValidPass123");
  assert.match(createCalls[0].password, /^\$2b\$/);
  assert.equal(jwt.verify(res.body.token, process.env.JWT_SECRET).sub, USER_A);
  assert.equal(JSON.stringify(res.body).includes("ValidPass123"), false);
});

test("register does not create a user when JWT config is invalid", async () => {
  resetState();
  storedUser = null;
  process.env.JWT_SECRET = "short";

  const res = mockResponse();
  await authController.registerUser(
    mockRequest({
      body: {
        name: "Alice A",
        email: "alice@example.com",
        password: "ValidPass123"
      }
    }),
    res
  );

  assert.equal(res.statusCode, 503);
  assert.equal(res.body.message, "Service unavailable");
  assert.equal(createCalls.length, 0);
});

test("register duplicate email returns 409 without a token", async () => {
  resetState();
  storedUser = { _id: USER_A, email: "alice@example.com" };

  const res = mockResponse();
  await authController.registerUser(
    mockRequest({
      body: {
        name: "Alice A",
        email: "alice@example.com",
        password: "ValidPass123"
      }
    }),
    res
  );

  assert.equal(res.statusCode, 409);
  assert.equal(res.body.message, "Email already registered");
  assert.equal(res.body.token, undefined);
  assert.equal(createCalls.length, 0);
});

test("login succeeds with the correct password", async () => {
  resetState();
  const hash = await bcrypt.hash("ValidPass123", 10);
  storedUser = {
    _id: USER_A,
    name: "Alice A",
    email: "alice@example.com",
    password: hash
  };

  const res = mockResponse();
  await authController.loginUser(
    mockRequest({
      body: { email: "  ALICE@Example.COM ", password: "ValidPass123" }
    }),
    res
  );

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.message, "Login successful");
  assert.equal(jwt.verify(res.body.token, process.env.JWT_SECRET).sub, USER_A);
  assert.equal(JSON.stringify(res.body).includes(hash), false);
  assert.equal(JSON.stringify(res.body).includes("ValidPass123"), false);
});

test("login wrong password and unknown email share the generic 401", async () => {
  resetState();
  const hash = await bcrypt.hash("ValidPass123", 10);
  storedUser = {
    _id: USER_A,
    name: "Alice A",
    email: "alice@example.com",
    password: hash
  };

  let res = mockResponse();
  await authController.loginUser(
    mockRequest({
      body: { email: "alice@example.com", password: "WrongPass99" }
    }),
    res
  );
  assert.equal(res.statusCode, 401);
  assert.equal(res.body.message, "Invalid email or password");

  storedUser = null;
  res = mockResponse();
  await authController.loginUser(
    mockRequest({
      body: { email: "ghost@example.com", password: "ValidPass123" }
    }),
    res
  );
  assert.equal(res.statusCode, 401);
  assert.equal(res.body.message, "Invalid email or password");
});

test("login malformed stored hash returns generic 401, not 500", async () => {
  resetState();
  storedUser = {
    _id: USER_A,
    name: "Alice A",
    email: "alice@example.com",
    password: "not-a-bcrypt-hash"
  };

  const res = mockResponse();
  await authController.loginUser(
    mockRequest({
      body: { email: "alice@example.com", password: "ValidPass123" }
    }),
    res
  );

  assert.equal(res.statusCode, 401);
  assert.equal(res.body.message, "Invalid email or password");
});

test("JWT config assertion enforces the 32-character minimum", () => {
  resetState();
  process.env.JWT_SECRET = "1234567890123456789012345678901";
  assert.throws(() => assertJwtConfig(), /JWT_SECRET/);

  process.env.JWT_SECRET = "12345678901234567890123456789012";
  assert.doesNotThrow(() => assertJwtConfig());
});

test("protect rejects missing, expired, and wrong-secret tokens", async () => {
  resetState();
  const expired = jwt.sign(
    { sub: USER_A },
    process.env.JWT_SECRET,
    { algorithm: "HS256", expiresIn: "-1h" }
  );
  const wrongSecret = jwt.sign(
    { sub: USER_A },
    "another-secret-that-is-also-32-chars-long",
    { algorithm: "HS256", expiresIn: "1h" }
  );

  for (const header of [undefined, expired, wrongSecret]) {
    const req = mockRequest({
      headers: header ? { authorization: `Bearer ${header}` } : {}
    });
    const res = mockResponse();
    let nextCalled = false;

    await protect(req, res, () => {
      nextCalled = true;
    });

    assert.equal(res.statusCode, 401);
    assert.equal(res.body.message, "Authentication required");
    assert.equal(nextCalled, false);
  }
});

test("protect sets req.userId from a valid token sub claim", async () => {
  resetState();
  const token = signToken(USER_A);
  const decoded = verifyToken(token);
  assert.equal(decoded.sub, USER_A);
  assert.equal(decoded.exp - decoded.iat, 3600);

  const req = mockRequest({
    headers: { authorization: `Bearer ${token}` }
  });
  const res = mockResponse();
  let nextCalled = false;

  await protect(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
  assert.equal(req.userId, USER_A);
  assert.equal(res.statusCode, null);
});

test("protect fails closed with generic 503 when JWT config is invalid", async () => {
  resetState();
  process.env.JWT_SECRET = "short";
  const req = mockRequest({
    headers: { authorization: "Bearer token" }
  });
  const res = mockResponse();
  let nextCalled = false;

  await protect(req, res, () => {
    nextCalled = true;
  });

  assert.equal(res.statusCode, 503);
  assert.equal(res.body.message, "Service unavailable");
  assert.equal(nextCalled, false);
});

test("createInterview uses token identity and ignores body userId", async () => {
  resetState();
  const req = mockRequest({
    userId: USER_A,
    body: {
      userId: USER_B,
      category: "Technical",
      question: "  Explain closures  ",
      answer: "  They capture scope  "
    }
  });
  const res = mockResponse();

  await interviewController.createInterview(req, res);

  assert.equal(res.statusCode, 201);
  assert.equal(createCalls.length, 1);
  assert.equal(createCalls[0].userId, USER_A);
  assert.equal(createCalls[0].question, "Explain closures");
  assert.equal(createCalls[0].answer, "They capture scope");
});

test("getInterviews queries only the token identity", async () => {
  resetState();
  const req = mockRequest({
    userId: USER_A,
    params: { userId: USER_B }
  });
  const res = mockResponse();

  await interviewController.getInterviews(req, res);

  assert.equal(res.statusCode, 200);
  assert.deepEqual(findQueries, [{ userId: USER_A }]);
});

test("interview DB errors return generic 500 and sanitized logs only", async () => {
  resetState();
  interviewDbShouldFail = true;

  const req = mockRequest({
    userId: USER_A,
    body: {
      category: "Technical",
      question: "SECRET_QUESTION",
      answer: "SECRET_ANSWER"
    }
  });
  const res = mockResponse();

  await interviewController.createInterview(req, res);

  assert.equal(res.statusCode, 500);
  assert.equal(res.body.message, "Unable to save interview practice");
  assert.deepEqual(capturedLogs, [
    ["Interview save failed:", "MongoNetworkError", 89]
  ]);
  assert.equal(JSON.stringify(res.body).includes("SECRET"), false);
  assert.equal(JSON.stringify(capturedLogs).includes("SECRET"), false);
});
