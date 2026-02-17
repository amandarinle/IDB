import test from "node:test";
import assert from "node:assert/strict";
import {
  aggregateCommitCountsByUsername,
  aggregateIssueCountsByUsername
} from "../js/about_stats_logic.mjs";
import { members } from "./test_members.mjs";

