// End-to-end API check. Start the server first (npm run dev), then: npm run test:smoke
const BASE = process.env.API_URL || "http://localhost:5000/api";

let passed = 0;
let failed = 0;

const check = (name, condition, extra = "") => {
  if (condition) {
    passed++;
    console.log(`  PASS  ${name}`);
  } else {
    failed++;
    console.log(`  FAIL  ${name} ${extra}`);
  }
};

const call = async (method, path, body, token) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = {};
  try {
    data = await res.json();
  } catch {}
  return { status: res.status, data };
};

(async () => {
  const email = `smoke_${Date.now()}@example.com`;
  const password = "Test@12345";
  console.log("Auth");

  let r = await call("POST", "/auth/register", { name: "Smoke", email, password });
  check("register returns 201 + token", r.status === 201 && !!r.data.token, r.status);
  const token = r.data.token;

  r = await call("POST", "/auth/register", { name: "Smoke", email, password });
  check("duplicate register returns 409", r.status === 409, r.status);

  r = await call("POST", "/auth/register", { name: "", email: "bad", password: "1" });
  check("invalid register returns 400", r.status === 400, r.status);

  r = await call("POST", "/auth/login", { email, password });
  check("login returns 200 + token", r.status === 200 && !!r.data.token, r.status);

  r = await call("POST", "/auth/login", { email, password: "wrong-pass" });
  check("wrong password returns 401", r.status === 401, r.status);

  console.log("Authorization");
  r = await call("GET", "/jobs");
  check("jobs without token returns 401", r.status === 401, r.status);

  console.log("Jobs");
  r = await call("POST", "/jobs", { role: "Dev" }, token);
  check("create without company returns 400", r.status === 400, r.status);

  r = await call("POST", "/jobs", { company: "X", role: "Dev", status: "Nope" }, token);
  check("create with invalid status returns 400", r.status === 400, r.status);

  r = await call(
    "POST",
    "/jobs",
    { company: "Acme", role: "Backend Intern", jobType: "Internship", appliedDate: "" },
    token,
  );
  check("create job returns 201", r.status === 201, r.status);
  const id = r.data.job?._id;

  await call("POST", "/jobs", { company: "Globex", role: "Designer", status: "Interview" }, token);

  r = await call("GET", "/jobs", null, token);
  check("list returns 2 jobs", r.status === 200 && r.data.count === 2, JSON.stringify(r.data));

  r = await call("GET", "/jobs?search=acme", null, token);
  check("search by company works", r.data.count === 1, JSON.stringify(r.data));

  r = await call("GET", "/jobs?status=Interview", null, token);
  check("filter by status works", r.data.count === 1, JSON.stringify(r.data));

  r = await call("GET", "/jobs?search=%5B", null, token);
  check("regex characters in search do not crash", r.status === 200, r.status);

  r = await call("GET", "/jobs/stats", null, token);
  check(
    "stats are correct",
    r.data.stats?.total === 2 && r.data.stats?.Applied === 1 && r.data.stats?.Interview === 1,
    JSON.stringify(r.data),
  );

  r = await call("GET", `/jobs/${id}`, null, token);
  check("get one job returns 200", r.status === 200 && r.data.job?.company === "Acme", r.status);

  r = await call("PUT", `/jobs/${id}`, { status: "Selected" }, token);
  check("update returns new status", r.status === 200 && r.data.job?.status === "Selected", r.status);

  r = await call("PUT", "/jobs/not-an-id", { status: "Selected" }, token);
  check("update with bad id returns 400", r.status === 400, r.status);

  r = await call("DELETE", `/jobs/${id}`, null, token);
  check("delete returns 200", r.status === 200, r.status);

  r = await call("DELETE", `/jobs/${id}`, null, token);
  check("deleting again returns 404", r.status === 404, r.status);

  // Data isolation: a second user must not see the first user's jobs
  const other = await call("POST", "/auth/register", {
    name: "Other",
    email: `other_${Date.now()}@example.com`,
    password,
  });
  r = await call("GET", "/jobs", null, other.data.token);
  check("other user sees 0 jobs", r.data.count === 0, JSON.stringify(r.data));

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error("Smoke test crashed. Is the server running?", err.message);
  process.exit(1);
});
