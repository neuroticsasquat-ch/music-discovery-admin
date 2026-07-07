import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// RTL's auto-cleanup relies on a global `afterEach`, which we don't enable
// (test.globals is off); register it explicitly so DOM doesn't leak between tests.
afterEach(cleanup);
