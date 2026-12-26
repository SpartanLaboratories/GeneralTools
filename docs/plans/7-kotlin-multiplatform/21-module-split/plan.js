/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "issue": 21,
  "slug": "21-module-split",
  "folder": "docs/plans/7-kotlin-multiplatform/21-module-split",
  "kind": "issue",
  "title": "Module split: core, desktop and the umbrella",
  "issueTitle": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
  "function": "On the multiplatform branch `feat/issue-7-kotlin-multiplatform` (#7), the library is a single Gradle module published as one artifact (`io.github.spartanlaboratories:GeneralTools`, 3.0.0), with `jvm`, `js` and `wasmJs` targets. Its platform code sits in source sets: `commonMain` holds the shared code and `jvmMain` holds `MiscJvm.kt` and `UserActions.kt` (at 7e171ab). The library is one module, so every JVM consumer gets the AWT and commons-io desktop code with the shared types, and module and artifact names cannot change after 3.0.0 without a break (#21). A plain Maven consumer of the root artifact gets no classes and must depend on `GeneralTools-jvm` (#17). What this run does is being written from the documents.",
  "status": "planned",
  "sized": "2026-12-25T23:14:38Z",
  "parent": {
    "issue": 7,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "master",
    "sha": "56d93e9",
    "date": "2026-12-06"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "gradle-build",
      "name": "Gradle build",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": "docs/dashboards/gradle-build/index.html"
    },
    {
      "slug": "build-logic",
      "name": "Build logic",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "plan",
    "since": "2026-12-25T23:14:38Z",
    "updated": "2026-12-26T01:18:51Z",
    "detail": "What the change leaves behind is recorded: six published components in place of four, nothing new for a consumer before 3.0.0, the state boards of all nine systems to generate again, what the later units keep and edit, three follow-ups and six known gaps. One follow-up is the release's: the organization now publishes through a workflow of its own, which has to be given the three modules.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [
      "considered",
      "verdict"
    ],
    "questions": [],
    "research": {
      "phase": "complete",
      "drafted": 0,
      "since": {
        "complete": "2026-12-26T00:17:16Z"
      },
      "nothing": true
    },
    "interview": [],
    "plan": {
      "state": "re-pass",
      "from": "parent",
      "since": "2026-12-25T23:14:38Z",
      "stages": [
        {
          "id": "re-pass",
          "state": "done",
          "started": "2026-12-25T23:14:38Z",
          "finished": "2026-12-26T00:49:32Z",
          "report": "The unit's slice of the design holds against the code as built. A trial of the three-module layout builds, tests and publishes the six components as designed. The design now also states who sets the umbrella's platform attribute, what a plain Maven build resolves until the root POM is rewritten, and which changelog section collects the branch's entries."
        },
        {
          "id": "write",
          "state": "done",
          "started": "2026-12-26T00:49:32Z",
          "finished": "2026-12-26T01:07:59Z",
          "report": "The plan is written in full: the moves, the build's conventions, the three modules, the README and changelog texts, the tests, and a proof that keeps the state before the split and compares it with the state after it."
        },
        {
          "id": "check",
          "state": "done",
          "started": "2026-12-26T01:07:59Z",
          "finished": "2026-12-26T01:10:39Z",
          "report": "The plan holds: its text alone, applied to the baseline, gives the tree that was built and tested, and its commands gave the results it states. The check made two things exact: a script divides the API dumps, because a dump's last empty line counts, and the texts on uploads and Maven say what the build does.",
          "result": "accepted"
        },
        {
          "id": "consequences",
          "state": "done",
          "started": "2026-12-26T01:10:39Z",
          "finished": "2026-12-26T01:18:51Z",
          "report": "What the change leaves behind is recorded: six published components in place of four, nothing new for a consumer before 3.0.0, the state boards of all nine systems to generate again, what the later units keep and edit, three follow-ups and six known gaps. One follow-up is the release's: the organization now publishes through a workflow of its own, which has to be given the three modules."
        },
        {
          "id": "report",
          "state": "current",
          "started": "2026-12-26T01:18:51Z"
        }
      ]
    },
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "plan-stage",
      "at": "2026-12-26T01:18:51Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T23:14:38Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ]
    },
    "next": null,
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null
  },
  "milestones": [],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's slice of the design holds against the code as built. A trial of the three-module layout builds, tests and publishes the six components as designed. The design now also states who sets the umbrella's platform attribute, what a plain Maven build resolves until the root POM is rewritten, and which changelog section collects the branch's entries."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is written in full: the moves, the build's conventions, the three modules, the README and changelog texts, the tests, and a proof that keeps the state before the split and compares it with the state after it."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds: its text alone, applied to the baseline, gives the tree that was built and tested, and its commands gave the results it states. The check made two things exact: a script divides the API dumps, because a dump's last empty line counts, and the texts on uploads and Maven say what the build does."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — What the change leaves behind is recorded: six published components in place of four, nothing new for a consumer before 3.0.0, the state boards of all nine systems to generate again, what the later units keep and edit, three follow-ups and six known gaps. One follow-up is the release's: the organization now publishes through a workflow of its own, which has to be given the three modules."
    }
  ],
  "rows": [],
  "impact": null,
  "tests": null,
  "roadmap": {
    "issue": 7,
    "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
    "asOf": "2026-12-20",
    "items": [
      {
        "issue": 26,
        "title": "Depend on kotlin-logging 8.0.7",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 20,
        "title": "Log through kotlin-logging in the JVM sources as well (MiscJvm.kt, UserActions.kt)",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 24,
        "title": "Keep dependency and plugin versions in a version catalog",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 25,
        "title": "Keep the shared build configuration in convention plugins",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 23,
        "title": "Set the Java floor apart from the toolchain and guard it in check",
        "state": "OPEN"
      },
      {
        "issue": 21,
        "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
        "state": "OPEN"
      },
      {
        "issue": 30,
        "title": "Review the seven built units of 3.0.0 against the test sets, their plans and the documentation standard",
        "state": "OPEN"
      },
      {
        "issue": 31,
        "title": "Release GeneralTools 3.0.0",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [],
  "documents": [],
  "notes": {},
  "foundation": {
    "at": "2026-12-25T23:14:38Z",
    "function": "On the multiplatform branch `feat/issue-7-kotlin-multiplatform` (#7), the library is a single Gradle module published as one artifact (`io.github.spartanlaboratories:GeneralTools`, 3.0.0), with `jvm`, `js` and `wasmJs` targets. Its platform code sits in source sets: `commonMain` holds the shared code and `jvmMain` holds `MiscJvm.kt` and `UserActions.kt` (at 7e171ab). The library is one module, so every JVM consumer gets the AWT and commons-io desktop code with the shared types, and module and artifact names cannot change after 3.0.0 without a break (#21). A plain Maven consumer of the root artifact gets no classes and must depend on `GeneralTools-jvm` (#17). What this run does is being written from the documents.",
    "considered": true
  },
  "issueBoards": {
    "20": "../20-jvm-logging/dashboard.html",
    "24": "../24-version-catalog/dashboard.html",
    "25": "../25-convention-plugins/dashboard.html",
    "26": "../26-kotlin-logging-version/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "gradle-build": "../../../dashboards/gradle-build/index.html"
    }
  }
}
);
