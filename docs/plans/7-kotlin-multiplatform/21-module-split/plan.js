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
  "function": "On `feat/issue-7-kotlin-multiplatform` the library is one Gradle module published under one name, so every JVM consumer gets the desktop code, on AWT and commons-io, with the shared types, and the names it is published under cannot change after 3.0.0 without a break (#21). This unit, the fifth of the eight Kotlin Multiplatform units, cuts it into three modules before anything is released: `GeneralTools-core`, multiplatform, with the common code and the general JVM helpers; `GeneralTools-desktop`, for the JVM, with `UserActions`; and `GeneralTools`, an umbrella without sources over both, so that a 2.x consumer keeps its one dependency line. With them come the build conventions they need, one upload that holds all three modules or is refused, and a written list of what they publish that every upload is compared with first. A consumer can rely on this: no package, class, function or behaviour changes; the two JVM jars together hold the classes of the former one; and a Gradle build that still asks for 2.2.0 beside a new artifact gets one copy of every class. Six components take the place of four, and no version moves: `3.0.0` stays unreleased. The Java floor's guard and the root POM for plain Maven come with the build's move onto the build framework (#41).",
  "status": "building",
  "sized": "2026-12-25T23:14:38Z",
  "parent": {
    "issue": 7,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-21-module-split",
  "baseline": {
    "ref": "feat/issue-7-kotlin-multiplatform",
    "sha": "56d93e9",
    "date": "2026-12-06"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "module-layout-and-published-shape",
      "name": "Module layout and published shape",
      "status": "built",
      "slot": 1,
      "board": "docs/dashboards/module-layout-and-published-shape/index.html"
    },
    {
      "slug": "build-logic",
      "name": "Build logic",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": null
    },
    {
      "slug": "publication-proof-and-release-set",
      "name": "Publication proof and release set",
      "status": "built",
      "slot": 1
    },
    {
      "slug": "api-reference-jars",
      "name": "API reference jars",
      "status": "built",
      "slot": 1
    },
    {
      "slug": "api-proof-harness",
      "name": "API proof harness",
      "status": "built",
      "slot": 1
    },
    {
      "slug": "test-suite",
      "name": "Test suite",
      "status": "built",
      "board": "docs/dashboards/test-suite/index.html",
      "slot": 9
    },
    {
      "slug": "gradle-build",
      "name": "Gradle build",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": "docs/dashboards/gradle-build/index.html"
    },
    {
      "slug": "java-floor",
      "name": "Java floor",
      "status": "planned",
      "slot": 1
    },
    {
      "slug": "failure-and-logging-seam",
      "name": "Failure and logging seam",
      "status": "built",
      "board": "docs/dashboards/failure-and-logging-seam/index.html",
      "slot": 2
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-26T04:32:43Z",
    "updated": "2026-12-26T06:20:42Z",
    "detail": "Document: 7 of 7 stages done; every stage done.",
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
      "built"
    ],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 2,
      "since": "2026-12-26T02:55:19Z"
    },
    "stages": [
      {
        "id": "before-state",
        "name": "The state before the split",
        "state": "done",
        "rows": [
          "split-proof"
        ],
        "brief": "What the one module builds, tests and publishes is kept outside the repository, to compare the three modules with",
        "kind": "check",
        "steps": [
          {
            "id": "build",
            "name": "Build, test and publish to the rehearsal repository",
            "state": "done",
            "finished": "2026-12-26T01:25:50Z"
          },
          {
            "id": "keep",
            "name": "Keep the published files, the test results and the dumps",
            "state": "done",
            "finished": "2026-12-26T01:26:01Z"
          }
        ],
        "started": "2026-12-26T01:22:56Z",
        "finished": "2026-12-26T01:26:01Z",
        "report": "The single module is built, tested and published at its state before the split: 406 tests on the JVM and 354 on each of JS and Wasm/JS pass, and its four published components, its test results and its two API dumps are kept outside the repository to compare the three modules with.",
        "result": "passed"
      },
      {
        "id": "moves",
        "name": "The file moves",
        "state": "done",
        "rows": [
          "three-modules",
          "desktop-tests",
          "api-dumps"
        ],
        "brief": "Every file that only moves stands in its module's folder with its content unchanged",
        "kind": "work",
        "steps": [
          {
            "id": "desktop",
            "name": "Move the user actions and their two tests",
            "state": "done",
            "finished": "2026-12-26T01:26:01Z"
          },
          {
            "id": "core",
            "name": "Move everything else, the dumps and the build script",
            "state": "done",
            "finished": "2026-12-26T01:26:01Z"
          },
          {
            "id": "renames",
            "name": "Read that all of them are pure renames",
            "state": "done",
            "finished": "2026-12-26T01:26:01Z"
          }
        ],
        "started": "2026-12-26T01:26:01Z",
        "finished": "2026-12-26T01:26:01Z",
        "report": "The user actions and their two tests stand in the desktop module, and everything else, with the two API dumps and the build script, in the core. All 75 moves are pure renames: no file changed its content."
      },
      {
        "id": "build-logic",
        "name": "The build's conventions",
        "state": "done",
        "rows": [
          "jvm-library-convention",
          "release-set",
          "component-listing",
          "folded-jars",
          "build-logic-tests"
        ],
        "brief": "The build can make a plain Kotlin/JVM library, and uploads its modules only together, once what they publish matches a written list",
        "kind": "work",
        "steps": [
          {
            "id": "catalog",
            "name": "Add the Kotlin/JVM plugin to the catalog",
            "state": "done",
            "finished": "2026-12-26T01:26:19Z"
          },
          {
            "id": "helpers",
            "name": "Add the release set, the jar checks and the component listing's reader",
            "state": "done",
            "finished": "2026-12-26T01:26:19Z"
          },
          {
            "id": "conventions",
            "name": "Add two conventions and extend two",
            "state": "done",
            "finished": "2026-12-26T01:26:19Z"
          },
          {
            "id": "tests",
            "name": "Test the helpers and the wiring",
            "state": "done",
            "finished": "2026-12-26T01:26:19Z"
          },
          {
            "id": "own-tests",
            "name": "Run the build's own tests",
            "state": "done",
            "finished": "2026-12-26T01:26:48Z"
          }
        ],
        "ref": "plan.md#build-logic",
        "started": "2026-12-26T01:26:01Z",
        "finished": "2026-12-26T01:26:48Z",
        "report": "The build can make a plain Kotlin/JVM library, stages every module with an upload of any one, refuses an upload of a part, and compares what the modules publish with a written list. The build's own 52 tests in 11 classes pass."
      },
      {
        "id": "modules",
        "name": "The three modules",
        "state": "done",
        "rows": [
          "three-modules",
          "umbrella",
          "component-listing",
          "folded-jars",
          "api-dumps",
          "desktop-tests"
        ],
        "brief": "The core, the desktop module and the umbrella build, each with its own dependencies, jars and API dump",
        "kind": "work",
        "steps": [
          {
            "id": "settings",
            "name": "Name the root project and include the modules",
            "state": "done",
            "finished": "2026-12-26T01:26:49Z"
          },
          {
            "id": "core",
            "name": "Give the core its own coordinates and constraint",
            "state": "done",
            "finished": "2026-12-26T01:26:49Z"
          },
          {
            "id": "desktop",
            "name": "Add the desktop module and its test support",
            "state": "done",
            "finished": "2026-12-26T01:26:49Z"
          },
          {
            "id": "dumps",
            "name": "Divide the API dump between the two modules",
            "state": "done",
            "finished": "2026-12-26T01:26:49Z"
          },
          {
            "id": "umbrella",
            "name": "Add the umbrella and its folded jars",
            "state": "done",
            "finished": "2026-12-26T01:26:49Z"
          },
          {
            "id": "root",
            "name": "Make the root script the aggregator",
            "state": "done",
            "finished": "2026-12-26T01:26:49Z"
          },
          {
            "id": "listing",
            "name": "List what the modules publish",
            "state": "done",
            "finished": "2026-12-26T01:26:49Z"
          },
          {
            "id": "attributes",
            "name": "Keep the dumps' line endings",
            "state": "done",
            "finished": "2026-12-26T01:26:50Z"
          }
        ],
        "started": "2026-12-26T01:26:48Z",
        "finished": "2026-12-26T01:27:00Z",
        "report": "The core, the desktop module and the umbrella have their build scripts, coordinates and constraints, the API dump is divided between the two modules, the root is the aggregator, and the listing states what the modules publish. The full build that follows is what shows they build."
      },
      {
        "id": "proof",
        "name": "The proof",
        "state": "done",
        "rows": [
          "split-proof"
        ],
        "brief": "The same classes, tests and declarations as before, in six components that are published and uploaded together",
        "kind": "check",
        "steps": [
          {
            "id": "full-build",
            "name": "Build, test and publish all three modules",
            "state": "done",
            "finished": "2026-12-26T01:28:09Z"
          },
          {
            "id": "api-dumps",
            "name": "Compare the API dumps",
            "state": "done",
            "finished": "2026-12-26T01:30:01Z"
          },
          {
            "id": "publications",
            "name": "Compare the published metadata",
            "state": "done",
            "finished": "2026-12-26T01:30:01Z"
          },
          {
            "id": "jars",
            "name": "Compare the classes and sources",
            "state": "done",
            "finished": "2026-12-26T01:30:01Z"
          },
          {
            "id": "tests",
            "name": "Compare the tests that ran",
            "state": "done",
            "finished": "2026-12-26T01:30:01Z"
          },
          {
            "id": "uploads",
            "name": "Read what an upload would hold",
            "state": "done",
            "finished": "2026-12-26T01:30:01Z"
          },
          {
            "id": "levels",
            "name": "Select two test sets on the desktop module and count the tests that run",
            "state": "done",
            "finished": "2026-12-26T01:30:01Z"
          },
          {
            "id": "resolve",
            "name": "Read what a consumer gets",
            "state": "done",
            "finished": "2026-12-26T01:30:01Z"
          },
          {
            "id": "probes",
            "name": "Break three wirings and one declaration and read the failures",
            "state": "done",
            "finished": "2026-12-26T01:30:02Z"
          },
          {
            "id": "change-set",
            "name": "Read the change set",
            "state": "done",
            "finished": "2026-12-26T01:30:02Z"
          }
        ],
        "started": "2026-12-26T01:27:00Z",
        "finished": "2026-12-26T01:30:22Z",
        "report": "The full build passes for all three modules and all nine checks saw exactly what the plan expects. The declarations, the classes and the library tests are those of before: 391 tests on the JVM of the core and 15 in the desktop module, 354 on each of JS and Wasm/JS, and the 52 of the build itself. The six published components match their written list, an upload asked of any one module holds all three, and nothing was uploaded. There is no deviation from the plan.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 3's findings",
          "state": "done",
          "finished": "2026-12-26T04:32:43Z",
          "report": "The six points are fixed: three tests of the helpers cover one more case each, and the documents state three known gaps as they are. All 1183 tests ran again and pass, and all nine checks of the proof saw what the plan expects."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-26T06:20:42Z",
      "note": "7 of 7 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T23:14:38Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-25T23:14:38Z",
          "ended": "2026-12-26T01:21:57Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-26T01:18:51Z"
          },
          "detail": "What the change leaves behind is recorded: six published components in place of four, nothing new for a consumer before 3.0.0, the state boards of all nine systems to generate again, what the later units keep and edit, three follow-ups and six known gaps. One follow-up is the release's: the organization now publishes through a workflow of its own, which has to be given the three modules.",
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
                "state": "done",
                "started": "2026-12-26T01:18:51Z",
                "finished": "2026-12-26T01:21:57Z",
                "report": "The plan is accepted: the library becomes a core module, a desktop module and an umbrella that are uploaded together, and no question is left open."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-26T01:21:57Z",
          "ended": "2026-12-26T01:22:56Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-26T01:21:57Z"
          },
          "detail": "The plan is accepted: the library becomes a core module, a desktop module and an umbrella that are uploaded together, and no question is left open.",
          "branch": "feat/issue-21-module-split"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-26T01:22:56Z",
          "ended": "2026-12-26T01:32:03Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T01:30:22Z",
            "note": "proof reported done; Quality Review next"
          },
          "detail": "The full build passes for all three modules and all nine checks saw exactly what the plan expects. The declarations, the classes and the library tests are those of before: 391 tests on the JVM of the core and 15 in the desktop module, 354 on each of JS and Wasm/JS, and the 52 of the build itself. The six published components match their written list, an upload asked of any one module holds all three, and nothing was uploaded. There is no deviation from the plan.",
          "stages": [
            {
              "id": "before-state",
              "name": "The state before the split",
              "state": "done",
              "rows": [
                "split-proof"
              ],
              "brief": "What the one module builds, tests and publishes is kept outside the repository, to compare the three modules with",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Build, test and publish to the rehearsal repository",
                  "state": "done",
                  "finished": "2026-12-26T01:25:50Z"
                },
                {
                  "id": "keep",
                  "name": "Keep the published files, the test results and the dumps",
                  "state": "done",
                  "finished": "2026-12-26T01:26:01Z"
                }
              ],
              "started": "2026-12-26T01:22:56Z",
              "finished": "2026-12-26T01:26:01Z",
              "report": "The single module is built, tested and published at its state before the split: 406 tests on the JVM and 354 on each of JS and Wasm/JS pass, and its four published components, its test results and its two API dumps are kept outside the repository to compare the three modules with.",
              "result": "passed"
            },
            {
              "id": "moves",
              "name": "The file moves",
              "state": "done",
              "rows": [
                "three-modules",
                "desktop-tests",
                "api-dumps"
              ],
              "brief": "Every file that only moves stands in its module's folder with its content unchanged",
              "kind": "work",
              "steps": [
                {
                  "id": "desktop",
                  "name": "Move the user actions and their two tests",
                  "state": "done",
                  "finished": "2026-12-26T01:26:01Z"
                },
                {
                  "id": "core",
                  "name": "Move everything else, the dumps and the build script",
                  "state": "done",
                  "finished": "2026-12-26T01:26:01Z"
                },
                {
                  "id": "renames",
                  "name": "Read that all of them are pure renames",
                  "state": "done",
                  "finished": "2026-12-26T01:26:01Z"
                }
              ],
              "started": "2026-12-26T01:26:01Z",
              "finished": "2026-12-26T01:26:01Z",
              "report": "The user actions and their two tests stand in the desktop module, and everything else, with the two API dumps and the build script, in the core. All 75 moves are pure renames: no file changed its content."
            },
            {
              "id": "build-logic",
              "name": "The build's conventions",
              "state": "done",
              "rows": [
                "jvm-library-convention",
                "release-set",
                "component-listing",
                "folded-jars",
                "build-logic-tests"
              ],
              "brief": "The build can make a plain Kotlin/JVM library, uploads its modules only together, and compares what they publish with a written list",
              "kind": "work",
              "steps": [
                {
                  "id": "catalog",
                  "name": "Add the Kotlin/JVM plugin to the catalog",
                  "state": "done",
                  "finished": "2026-12-26T01:26:19Z"
                },
                {
                  "id": "helpers",
                  "name": "Add the release set, the jar checks and the component listing's reader",
                  "state": "done",
                  "finished": "2026-12-26T01:26:19Z"
                },
                {
                  "id": "conventions",
                  "name": "Add two conventions and extend two",
                  "state": "done",
                  "finished": "2026-12-26T01:26:19Z"
                },
                {
                  "id": "tests",
                  "name": "Test the helpers and the wiring",
                  "state": "done",
                  "finished": "2026-12-26T01:26:19Z"
                },
                {
                  "id": "own-tests",
                  "name": "Run the build's own tests",
                  "state": "done",
                  "finished": "2026-12-26T01:26:48Z"
                }
              ],
              "ref": "plan.md#build-logic",
              "started": "2026-12-26T01:26:01Z",
              "finished": "2026-12-26T01:26:48Z",
              "report": "The build can make a plain Kotlin/JVM library, stages every module with an upload of any one, refuses an upload of a part, and compares what the modules publish with a written list. The build's own 52 tests in 11 classes pass."
            },
            {
              "id": "modules",
              "name": "The three modules",
              "state": "done",
              "rows": [
                "three-modules",
                "umbrella",
                "component-listing",
                "folded-jars",
                "api-dumps",
                "desktop-tests"
              ],
              "brief": "The core, the desktop module and the umbrella build, each with its own dependencies, jars and API dump",
              "kind": "work",
              "steps": [
                {
                  "id": "settings",
                  "name": "Name the root project and include the modules",
                  "state": "done",
                  "finished": "2026-12-26T01:26:49Z"
                },
                {
                  "id": "core",
                  "name": "Give the core its own coordinates and constraint",
                  "state": "done",
                  "finished": "2026-12-26T01:26:49Z"
                },
                {
                  "id": "desktop",
                  "name": "Add the desktop module and its test support",
                  "state": "done",
                  "finished": "2026-12-26T01:26:49Z"
                },
                {
                  "id": "dumps",
                  "name": "Divide the API dump between the two modules",
                  "state": "done",
                  "finished": "2026-12-26T01:26:49Z"
                },
                {
                  "id": "umbrella",
                  "name": "Add the umbrella and its folded jars",
                  "state": "done",
                  "finished": "2026-12-26T01:26:49Z"
                },
                {
                  "id": "root",
                  "name": "Make the root script the aggregator",
                  "state": "done",
                  "finished": "2026-12-26T01:26:49Z"
                },
                {
                  "id": "listing",
                  "name": "List what the modules publish",
                  "state": "done",
                  "finished": "2026-12-26T01:26:49Z"
                },
                {
                  "id": "attributes",
                  "name": "Keep the dumps' line endings",
                  "state": "done",
                  "finished": "2026-12-26T01:26:50Z"
                }
              ],
              "started": "2026-12-26T01:26:48Z",
              "finished": "2026-12-26T01:27:00Z",
              "report": "The core, the desktop module and the umbrella have their build scripts, coordinates and constraints, the API dump is divided between the two modules, the root is the aggregator, and the listing states what the modules publish. The full build that follows is what shows they build."
            },
            {
              "id": "proof",
              "name": "The proof",
              "state": "done",
              "rows": [
                "split-proof"
              ],
              "brief": "The same classes, tests and declarations as before, in six components that are published and uploaded together",
              "kind": "check",
              "steps": [
                {
                  "id": "full-build",
                  "name": "Build, test and publish all three modules",
                  "state": "done",
                  "finished": "2026-12-26T01:28:09Z"
                },
                {
                  "id": "api-dumps",
                  "name": "Compare the API dumps",
                  "state": "done",
                  "finished": "2026-12-26T01:30:01Z"
                },
                {
                  "id": "publications",
                  "name": "Compare the published metadata",
                  "state": "done",
                  "finished": "2026-12-26T01:30:01Z"
                },
                {
                  "id": "jars",
                  "name": "Compare the classes and sources",
                  "state": "done",
                  "finished": "2026-12-26T01:30:01Z"
                },
                {
                  "id": "tests",
                  "name": "Compare the tests that ran",
                  "state": "done",
                  "finished": "2026-12-26T01:30:01Z"
                },
                {
                  "id": "uploads",
                  "name": "Read what an upload would hold",
                  "state": "done",
                  "finished": "2026-12-26T01:30:01Z"
                },
                {
                  "id": "levels",
                  "name": "Select a test set the desktop module has no test for",
                  "state": "done",
                  "finished": "2026-12-26T01:30:01Z"
                },
                {
                  "id": "resolve",
                  "name": "Read what a consumer gets",
                  "state": "done",
                  "finished": "2026-12-26T01:30:01Z"
                },
                {
                  "id": "probes",
                  "name": "Break three wirings and read the failures",
                  "state": "done",
                  "finished": "2026-12-26T01:30:02Z"
                },
                {
                  "id": "change-set",
                  "name": "Read the change set",
                  "state": "done",
                  "finished": "2026-12-26T01:30:02Z"
                }
              ],
              "started": "2026-12-26T01:27:00Z",
              "finished": "2026-12-26T01:30:22Z",
              "report": "The full build passes for all three modules and all nine checks saw exactly what the plan expects. The declarations, the classes and the library tests are those of before: 391 tests on the JVM of the core and 15 in the desktop module, 354 on each of JS and Wasm/JS, and the 52 of the build itself. The six published components match their written list, an upload asked of any one module holds all three, and nothing was uploaded. There is no deviation from the plan.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-26T01:32:03Z",
          "ended": "2026-12-26T01:43:41Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T01:32:03Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T01:43:41Z",
              "findings": {
                "documentation": 0,
                "test": 7,
                "code": 2
              },
              "severity": {
                "minor": 1,
                "other": 8
              },
              "route": "re-plan-then-remediation"
            }
          ]
        },
        {
          "since": "2026-12-26T02:33:46Z",
          "ended": "2026-12-26T02:55:19Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T02:33:46Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T02:55:19Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "re-plan-then-remediation"
            }
          ]
        },
        {
          "since": "2026-12-26T03:31:00Z",
          "ended": "2026-12-26T03:59:07Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T03:31:00Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T03:59:07Z",
              "findings": {
                "documentation": 0,
                "test": 5,
                "code": 1
              },
              "severity": {
                "minor": 5,
                "other": 1
              }
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-26T01:43:41Z",
          "ended": "2026-12-26T02:33:46Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T02:33:46Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "The fixes are built as the amended plan states them, with no deviation. The full build passes, with 61 tests of the build itself and the same library tests as before, and all nine checks of the proof saw what the plan expects: an upload compares first, and one that leaves a task out is refused.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-26T02:27:45Z",
                "report": "The plan is amended: an upload compares the publications with the written list first and is refused when any task is excluded, a line that stands twice in the list fails, and tests or the proof now hold the wiring that nothing held."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-26T02:27:45Z",
                "finished": "2026-12-26T02:33:46Z",
                "report": "The fixes are built as the amended plan states them, with no deviation. The full build passes, with 61 tests of the build itself and the same library tests as before, and all nine checks of the proof saw what the plan expects: an upload compares first, and one that leaves a task out is refused."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-26T02:33:46Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T01:43:41Z",
              "findings": {
                "documentation": 0,
                "test": 7,
                "code": 2
              },
              "severity": {
                "minor": 1,
                "other": 8
              },
              "route": "re-plan-then-remediation"
            }
          ]
        },
        {
          "since": "2026-12-26T02:55:19Z",
          "ended": "2026-12-26T03:31:00Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T03:31:00Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "The fixes are built as the amended plan states them, with no deviation. The full build passes, with 68 tests of the build itself and the same library tests as before, and all nine checks of the proof saw what the plan expects.",
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-26T03:26:05Z",
                "report": "The plan is amended: an upload that skips the rebuilding of the other modules is refused too, and tests now hold the upload guard at the task graph and what both library conventions set."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "started": "2026-12-26T03:26:05Z",
                "finished": "2026-12-26T03:31:00Z",
                "report": "The fixes are built as the amended plan states them, with no deviation. The full build passes, with 68 tests of the build itself and the same library tests as before, and all nine checks of the proof saw what the plan expects."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-26T03:31:00Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T02:55:19Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "re-plan-then-remediation"
            }
          ]
        },
        {
          "since": "2026-12-26T03:59:07Z",
          "ended": "2026-12-26T03:59:36Z",
          "endedBy": "halted",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T03:59:07Z",
            "note": "Quality Review 3: changes-requested"
          },
          "detail": "No test fails and no defect is found in the code. Six small points are left, none of which blocks: three edges in the tests of the helpers, two wordings of the known gaps, and the stated reason why CI does not compare what is published.",
          "remediation": {
            "pass": 3
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T03:59:07Z",
              "findings": {
                "documentation": 0,
                "test": 5,
                "code": 1
              },
              "severity": {
                "minor": 5,
                "other": 1
              }
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "The third and last review found no defect in the code and lists six small points, none of which blocks. How should the work go on?",
              "options": [
                "Fix all six, run the tests and checks again, and go on without a fourth review",
                "Fix all six, then run a fourth review",
                "Change nothing now and list the six as follow-ups"
              ],
              "answer": "Fix all six points, run the tests and checks again, and go on without a fourth review.",
              "asked": "2026-12-26T03:59:36Z",
              "answered": "2026-12-26T04:18:27Z"
            }
          ]
        },
        {
          "since": "2026-12-26T04:18:27Z",
          "ended": "2026-12-26T04:32:43Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T04:32:43Z",
            "note": "1 of 1 stage done"
          },
          "detail": "The six points are fixed: three tests of the helpers cover one more case each, and the documents state three known gaps as they are. All 1183 tests ran again and pass, and all nine checks of the proof saw what the plan expects.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 3's findings",
                "state": "done",
                "finished": "2026-12-26T04:32:43Z",
                "report": "The six points are fixed: three tests of the helpers cover one more case each, and the documents state three known gaps as they are. All 1183 tests ran again and pass, and all nine checks of the proof saw what the plan expects."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T03:59:07Z",
              "findings": {
                "documentation": 0,
                "test": 5,
                "code": 1
              },
              "severity": {
                "minor": 5,
                "other": 1
              },
              "route": "on-the-spot"
            }
          ]
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T01:43:41Z",
        "findings": {
          "documentation": 0,
          "test": 7,
          "code": 2
        },
        "severity": {
          "minor": 1,
          "other": 8
        },
        "route": "re-plan-then-remediation"
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T02:55:19Z",
        "findings": {
          "documentation": 0,
          "test": 3,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 4
        },
        "route": "re-plan-then-remediation"
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T03:59:07Z",
        "findings": {
          "documentation": 0,
          "test": 5,
          "code": 1
        },
        "severity": {
          "minor": 5,
          "other": 1
        },
        "route": "on-the-spot"
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "asked": [
      {
        "step": "remediation",
        "text": "The third and last review found no defect in the code and lists six small points, none of which blocks. How should the work go on?",
        "options": [
          "Fix all six, run the tests and checks again, and go on without a fourth review",
          "Fix all six, then run a fourth review",
          "Change nothing now and list the six as follow-ups"
        ],
        "answer": "Fix all six points, run the tests and checks again, and go on without a fourth review.",
        "asked": "2026-12-26T03:59:36Z",
        "answered": "2026-12-26T04:18:27Z"
      }
    ],
    "waits": [
      {
        "step": "remediation",
        "since": "2026-12-26T03:59:36Z",
        "ended": "2026-12-26T04:18:27Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-26T04:32:43Z",
          "finished": "2026-12-26T04:47:40Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-26T04:47:40Z",
          "finished": "2026-12-26T05:10:34Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-26T05:10:34Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-26T05:10:34Z",
          "finished": "2026-12-26T05:44:53Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-26T05:44:53Z",
          "finished": "2026-12-26T05:54:25Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-26T05:54:25Z",
          "finished": "2026-12-26T06:19:23Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-26T06:19:23Z",
          "finished": "2026-12-26T06:20:42Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-11-22",
      "ref": "../research/README.md#published-shape-after-the-split",
      "note": "The parent's verified research on the published shape after the split, the convention plugins and the version catalog. This unit found nothing further to research: a trial of the three-module layout built, tested and published the six components as designed."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-11-22",
      "ref": "../architecture.md#10-alternatives-considered",
      "note": "The parent's alternatives for the module layout, the umbrella and the published shape. The design was revised on 2026-12-25: this unit comes first of the four that remain, before the build's move onto the build framework (#41), which takes the Java floor and the root POM for plain Maven."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "Five stages: the state before the split is kept, the files move unchanged, the build's conventions and the three modules follow, and a proof compares the result with the kept state. The plan was amended after Quality Reviews 1 and 2; what that changed stands in the As built column."
    }
  ],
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
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Branch `feat/issue-21-module-split` cut; implementation starts at before-state"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "before-state done; moves current: The file moves"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "moves done; build-logic current: The build's conventions"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "build-logic done; modules current: The three modules"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "modules done; proof current: The proof"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Implementation done (5 stages); Quality Review next"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: changes requested, 9 findings (1 minor, 8 other; 7 test, 2 code)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: changes requested, 4 findings (4 other; 3 test, 1 code)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution of Quality Review 2: 1 stage done; Fixes for Quality Review 2's findings current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution of Quality Review 2: 2 stages done; Quality Review 3 current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 3: changes requested, 6 findings (5 minor, 1 other; 5 test, 1 code)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Halted at Resolution: waiting on you (How to go on after the third review, which found no defect and lists six small points)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resumed at the Resolution of Quality Review 3"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "three-modules",
      "group": "Code",
      "name": "The core and the desktop module",
      "system": "module-layout-and-published-shape",
      "where": "settings.gradle.kts, GeneralTools-core/, GeneralTools-desktop/",
      "gap": {
        "kind": "missing",
        "summary": "The library is one module. Every JVM consumer gets the desktop code, on AWT and commons-io, together with the shared types, although nothing else in the library uses it. Module and artifact names cannot change after 3.0.0 without a break, so the first multiplatform release fixes them.",
        "evidence": [
          "`settings.gradle.kts:9` — one project, `GeneralTools`, is both the root and the library",
          "`src/jvmMain/kotlin/generaltools/UserActions.kt:4-14` — the commons-io and AWT imports, the only file that has them",
          "`build.gradle.kts:16` — commons-io, a run-time dependency of every JVM consumer"
        ],
        "source": "plan.md, Current state",
        "link": "plan.md#current-state"
      },
      "options": [
        {
          "id": "core-and-desktop",
          "name": "`GeneralTools-core`, multiplatform, with the common code and `MiscJvm.kt`, and `GeneralTools-desktop`, Kotlin/JVM, with `UserActions.kt` and the core in API scope, at one version",
          "verdict": "accepted",
          "why": "A JVM server or a web build gets no desktop code, and an application that declares its device family's one artifact gets the core with it. No package, class or function changes, so every import and linked call holds.",
          "source": "../architecture.md S14",
          "link": "../architecture.md#s14-module-layout-and-published-shape"
        },
        {
          "id": "one-module",
          "name": "One module for everything, with the desktop code in its JVM source set",
          "verdict": "declined",
          "why": "Every JVM consumer gets the code that drives a mouse, a keyboard and a screen, and a later Android family could not leave it out of the one `jvm` variant.",
          "wins": "If no second device family were ever planned and the desktop code had no dependency of its own.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "miscjvm-in-desktop",
          "name": "`MiscJvm.kt` in the desktop module",
          "verdict": "declined",
          "why": "Its functions compile into the facade class `MiscKt`, which the common code shares and which cannot span two jars, so moving them is a binary break outside the break set. They are general JVM helpers, not desktop ones.",
          "wins": "If that break were acceptable and the three functions drove a desktop.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "desktop-package",
          "name": "A package of its own for the desktop code",
          "verdict": "declined",
          "why": "It removes the limit on the Java module path but renames the package of `UserActionsKt`, a source and binary break for every caller, for a way of consuming the library that no consumer uses.",
          "wins": "If a consumer needed both modules together on the module path.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "desktop-without-core",
          "name": "The desktop module without a dependency on the core",
          "verdict": "declined",
          "why": "An application that declares only the desktop artifact would get no `Color` or geometry, and adding the dependency in a minor would change what its consumers resolve.",
          "wins": "If the desktop code were a standalone tool whose consumers must not receive the core.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "desktop-multiplatform",
          "name": "The desktop module as a multiplatform module with only a `jvm()` target",
          "verdict": "declined",
          "why": "It adds a root artifact without classes and a `-jvm` artifact, a problem for Maven consumers, for no gain while the family has one target.",
          "wins": "If the desktop family gained a second target.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "version-per-module",
          "name": "A version per module",
          "verdict": "declined",
          "why": "The modules are one library cut by device family: one tag, one release and one CHANGELOG section would stop describing what was published.",
          "wins": "If the modules had different release cadences and consumers of only one of them.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "lowercase-names",
          "name": "Lowercase artifact names (`generaltools-core`)",
          "verdict": "declined",
          "why": "Beside the mixed-case `GeneralTools` the library would have two spellings for good, since coordinates are case-sensitive and cannot be withdrawn.",
          "wins": "If the umbrella's coordinate were changing too.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The library is built as three modules: `GeneralTools-core`, `GeneralTools-desktop` and the umbrella `GeneralTools`.",
            "state": "as-planned"
          },
          {
            "text": "Each module's folder, Gradle project and artifact id carry one name.",
            "state": "as-planned"
          },
          {
            "text": "The root project is named `GeneralTools-build` in `settings.gradle.kts`, and the umbrella is the one project named `GeneralTools`.",
            "state": "as-planned"
          },
          {
            "text": "Both web targets set `outputModuleName` to the project's name.",
            "state": "as-planned"
          },
          {
            "text": "`GeneralTools-core` holds all of `commonMain`, and `MiscJvm.kt` in `jvmMain`.",
            "state": "as-planned"
          },
          {
            "text": "`GeneralTools-desktop` holds `UserActions.kt`.",
            "state": "as-planned"
          },
          {
            "text": "The desktop module has the core in API scope.",
            "state": "as-planned"
          },
          {
            "text": "No declaration, package, class or behaviour changed: the 32 class files equal the former jar's but for the Kotlin module name each carries, and the same tests pass.",
            "state": "as-planned"
          },
          {
            "text": "The six components carry `3.0.0`, from `gradle.properties`.",
            "state": "as-planned"
          },
          {
            "text": "75 files moved in a stage of their own with their content unchanged. The dumps and the build script were edited after the move, and the comments of `LogCapture.kt` later still.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The library becomes three modules: `GeneralTools-core`, `GeneralTools-desktop` and the umbrella `GeneralTools`.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "Three modules, each in a folder and a Gradle project named after its artifact: `GeneralTools-core` (Kotlin Multiplatform: everything in `commonMain`, and `MiscJvm.kt` in `jvmMain`), `GeneralTools-desktop` (Kotlin/JVM: `UserActions.kt`) and `GeneralTools`, an umbrella without sources. Six components are published at `3.0.0`: `GeneralTools`, `GeneralTools-core`, `GeneralTools-core-jvm`, `GeneralTools-core-js`, `GeneralTools-core-wasm-js` and `GeneralTools-desktop`. · A 2.x consumer keeps its one dependency line: `io.github.spartanlaboratories:GeneralTools` brings every class it had. A web build …",
              "hash": "f01fc75cfffb"
            }
          },
          {
            "text": "Each module's folder, Gradle project and artifact id carry one name.",
            "ref": "plan.md#the-layout",
            "excerpt": {
              "ref": "plan.md#the-layout",
              "heading": "The layout",
              "paragraph": "The finished repository, down to the files this change adds or moves:",
              "hash": "0c313ad7ae26"
            }
          },
          {
            "text": "The root project is named `GeneralTools-build`, so that the umbrella is the one project named `GeneralTools`.",
            "ref": "plan.md#the-layout",
            "excerpt": {
              "ref": "plan.md#the-layout",
              "heading": "The layout",
              "paragraph": "The finished repository, down to the files this change adds or moves:",
              "hash": "0c313ad7ae26"
            }
          },
          {
            "text": "Each web target names its output after the artifact, because the Kotlin plugin's default would put the root project's name before it.",
            "ref": "plan.md#generaltoolskotlin-multiplatform-librarygradlekts",
            "excerpt": {
              "ref": "plan.md#generaltoolskotlin-multiplatform-librarygradlekts",
              "heading": "`generaltools.kotlin-multiplatform-library.gradle.kts`",
              "paragraph": "It reads the shared language floor, and names each web target's output after the artifact.",
              "hash": "775730c890c0"
            }
          },
          {
            "text": "`GeneralTools-core`, a Kotlin Multiplatform module, holds everything in `commonMain`, and `MiscJvm.kt` in `jvmMain`.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "Three modules, each in a folder and a Gradle project named after its artifact: `GeneralTools-core` (Kotlin Multiplatform: everything in `commonMain`, and `MiscJvm.kt` in `jvmMain`), `GeneralTools-desktop` (Kotlin/JVM: `UserActions.kt`) and `GeneralTools`, an umbrella without sources. Six components are published at `3.0.0`: `GeneralTools`, `GeneralTools-core`, `GeneralTools-core-jvm`, `GeneralTools-core-js`, `GeneralTools-core-wasm-js` and `GeneralTools-desktop`. · A 2.x consumer keeps its one dependency line: `io.github.spartanlaboratories:GeneralTools` brings every class it had. A web build …",
              "hash": "f01fc75cfffb"
            }
          },
          {
            "text": "`GeneralTools-desktop`, a Kotlin/JVM module, holds `UserActions.kt`.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "Three modules, each in a folder and a Gradle project named after its artifact: `GeneralTools-core` (Kotlin Multiplatform: everything in `commonMain`, and `MiscJvm.kt` in `jvmMain`), `GeneralTools-desktop` (Kotlin/JVM: `UserActions.kt`) and `GeneralTools`, an umbrella without sources. Six components are published at `3.0.0`: `GeneralTools`, `GeneralTools-core`, `GeneralTools-core-jvm`, `GeneralTools-core-js`, `GeneralTools-core-wasm-js` and `GeneralTools-desktop`. · A 2.x consumer keeps its one dependency line: `io.github.spartanlaboratories:GeneralTools` brings every class it had. A web build …",
              "hash": "f01fc75cfffb"
            }
          },
          {
            "text": "The desktop module depends on the core in API scope, so that a desktop program declares that module alone.",
            "ref": "plan.md#generaltools-desktopbuildgradlekts-new",
            "excerpt": {
              "ref": "plan.md#generaltools-desktopbuildgradlekts-new",
              "heading": "`GeneralTools-desktop/build.gradle.kts` (new)",
              "paragraph": "The core is in API scope, so that a desktop program declares this module alone, and so that the slf4j API that kotlin-logging needs at run time arrives from the one module that declares it.",
              "hash": "f965f220eaed"
            }
          },
          {
            "text": "No declaration, package, class or behaviour of the library changes.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "Three modules, each in a folder and a Gradle project named after its artifact: `GeneralTools-core` (Kotlin Multiplatform: everything in `commonMain`, and `MiscJvm.kt` in `jvmMain`), `GeneralTools-desktop` (Kotlin/JVM: `UserActions.kt`) and `GeneralTools`, an umbrella without sources. Six components are published at `3.0.0`: `GeneralTools`, `GeneralTools-core`, `GeneralTools-core-jvm`, `GeneralTools-core-js`, `GeneralTools-core-wasm-js` and `GeneralTools-desktop`. · A 2.x consumer keeps its one dependency line: `io.github.spartanlaboratories:GeneralTools` brings every class it had. A web build …",
              "hash": "f01fc75cfffb"
            }
          },
          {
            "text": "The six published components carry one version, `3.0.0`.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "Three modules, each in a folder and a Gradle project named after its artifact: `GeneralTools-core` (Kotlin Multiplatform: everything in `commonMain`, and `MiscJvm.kt` in `jvmMain`), `GeneralTools-desktop` (Kotlin/JVM: `UserActions.kt`) and `GeneralTools`, an umbrella without sources. Six components are published at `3.0.0`: `GeneralTools`, `GeneralTools-core`, `GeneralTools-core-jvm`, `GeneralTools-core-js`, `GeneralTools-core-wasm-js` and `GeneralTools-desktop`. · A 2.x consumer keeps its one dependency line: `io.github.spartanlaboratories:GeneralTools` brings every class it had. A web build …",
              "hash": "f01fc75cfffb"
            }
          },
          {
            "text": "The files move in a stage of their own, each with its content unchanged.",
            "ref": "plan.md#stages",
            "excerpt": {
              "ref": "plan.md#stages",
              "heading": "Stages",
              "paragraph": "From the end of `moves` to the end of `modules` the main build is incomplete and builds nothing of the library; `build-logic` is checked on its own in between, with `./gradlew :build-logic:test`. `README.md` and `CHANGELOG.md` are written from Documentation impact after the proof, with the as-built record; they are part of the same change.",
              "hash": "959cb72befb7"
            }
          }
        ],
        "defense": "The cut follows what the code needs: only `UserActions.kt` uses AWT and commons-io, and nothing else in the library uses it. The names are fixed before the first multiplatform release, since a published artifact can be neither renamed nor withdrawn. It is a move of files and build scripts, and no source of the library changes with it.",
        "steps": [
          {
            "id": "moves",
            "what": "Move `UserActions.kt` and its two tests to the desktop module, and everything else, with the API dumps and the build script, to the core.",
            "files": [
              "GeneralTools-core/",
              "GeneralTools-desktop/"
            ],
            "check": "Every one of the 75 files is a pure rename",
            "link": "plan.md#the-moves"
          },
          {
            "id": "settings",
            "what": "Name the root project `GeneralTools-build` and include the three modules.",
            "files": [
              "settings.gradle.kts"
            ],
            "check": "`full-build` builds, tests and publishes all three",
            "link": "plan.md#settings-the-root-projects-name-and-the-modules"
          },
          {
            "id": "core",
            "what": "Give the core its own coordinates, its module name and the constraint on the umbrella.",
            "files": [
              "GeneralTools-core/build.gradle.kts"
            ],
            "check": "`publications` compares its metadata with the single module's",
            "link": "plan.md#generaltools-corebuildgradlekts"
          },
          {
            "id": "desktop",
            "what": "Add the desktop module on the Kotlin/JVM convention, with the core in API scope.",
            "files": [
              "GeneralTools-desktop/build.gradle.kts"
            ],
            "check": "`resolve` reads what a build that declares it alone gets",
            "link": "plan.md#generaltools-desktopbuildgradlekts-new"
          }
        ],
        "tests": [
          "component, integration, deterministic, e2e and nonfunctional: every test of the library runs as before, 391 on the core's JVM, 354 each on JS and Wasm/JS, and 15 in the desktop module",
          "integration: `LibraryConventionsTest` reads that a web target names its output after the module"
        ],
        "risks": [
          "The two JVM jars share a package, so a consumer on the Java module path uses one of them and not both",
          "The core's constraint on the umbrella is written as coordinates, because a project dependency back to the umbrella would be a cycle",
          "The JS file name a bundler sees follows the artifact; no web artifact is released yet"
        ],
        "source": "plan.md Requirements 1 and 3, The layout, The modules",
        "link": "plan.md#the-layout"
      }
    },
    {
      "id": "umbrella",
      "group": "Code",
      "name": "The `GeneralTools` umbrella and the one copy of the classes",
      "system": "module-layout-and-published-shape",
      "where": "GeneralTools/build.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "`GeneralTools` is the multiplatform root and holds no class. A plain Maven build that keeps its 2.x line gets an artifact without classes. Once the code is in artifacts of other names, nothing keeps a build that still asks for `GeneralTools:2.2.0` from holding every class twice.",
        "evidence": [
          "`README.md:26` — `GeneralTools`: Gradle module metadata, no classes",
          "`README.md:324` — a Maven build has to declare `GeneralTools-jvm` in its place",
          "`build.gradle.kts:25` — the one coordinate, with no constraint beside it"
        ],
        "source": "plan.md, Requirements 2 and 4",
        "link": "plan.md#requirements"
      },
      "options": [
        {
          "id": "source-less-umbrella",
          "name": "`GeneralTools` as a `java-library` module without sources, with both modules in API scope, and a constraint in both modules that raises any older `GeneralTools` to their own version",
          "verdict": "accepted",
          "why": "A 2.x consumer keeps its one line, in Gradle and in Maven. In a Gradle build that still asks for 2.2.0 beside a new artifact, the constraint selects the umbrella and leaves one copy of every class.",
          "source": "../architecture.md S14",
          "link": "../architecture.md#s14-module-layout-and-published-shape"
        },
        {
          "id": "no-umbrella",
          "name": "No `GeneralTools` 3.0.0 at all: consumers move to the new artifacts",
          "verdict": "declined",
          "why": "Every 2.x consumer would change its coordinate, and a build that still held 2.2.0 would have two copies of every class and nothing to align them.",
          "wins": "If no 2.x consumer existed.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "multiplatform-umbrella",
          "name": "A multiplatform umbrella",
          "verdict": "declined",
          "why": "Three more components on Maven Central and two empty web libraries, for no prior art; every 2.x consumer is a JVM build.",
          "wins": "If a project with web targets had to declare the one line `GeneralTools` in its common code.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "metadata-only-umbrella",
          "name": "A metadata-only umbrella (a POM with no jar)",
          "verdict": "declined",
          "why": "Maven's dependency type defaults to `jar`, so a consumer that keeps its declaration would fail. An empty jar costs nothing.",
          "wins": "If Maven consumers declared `<type>pom</type>`.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "kotlin-umbrella",
          "name": "The umbrella as a Kotlin/JVM module",
          "verdict": "declined",
          "why": "The Kotlin plugin writes an empty API dump for a module with no source and puts explicit-API rules on it; `java-library` publishes the same files.",
          "wins": "If the umbrella held Kotlin source.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "capabilities",
          "name": "Capabilities in place of the constraint",
          "verdict": "declined",
          "why": "The core and the desktop module would both declare the capability and collide with each other and with the umbrella in every ordinary build. Maven has no form of it.",
          "wins": "If one module alone replaced the old artifact.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`GeneralTools` is a module of one build script, without sources.",
            "state": "as-planned"
          },
          {
            "text": "It has the core and the desktop module in API scope.",
            "state": "as-planned"
          },
          {
            "text": "It publishes an empty jar, which Gradle and a reader of POMs both resolve.",
            "state": "as-planned"
          },
          {
            "text": "The one line `io.github.spartanlaboratories:GeneralTools` brings both JVM jars, which together hold every class of the former one.",
            "state": "as-planned"
          },
          {
            "text": "It applies `java-library` and `generaltools.published-library`, and no Kotlin plugin.",
            "state": "as-planned"
          },
          {
            "text": "Both variants carry the Kotlin platform attribute `jvm`, and a web build that asks for the umbrella is refused there.",
            "state": "as-planned"
          },
          {
            "text": "Both modules publish the constraint, and a build that holds `GeneralTools:2.2.0` beside either of them selects the umbrella of 3.0.0.",
            "state": "as-planned"
          },
          {
            "text": "The README's migration notes say how a Maven build gets one copy.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`GeneralTools` becomes an umbrella without sources.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "The umbrella brings the core and the desktop module in API scope.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "The umbrella publishes an empty jar, which a Gradle and a Maven build both get.",
            "ref": "plan.md#what-a-consumer-resolves",
            "excerpt": {
              "ref": "plan.md#what-a-consumer-resolves",
              "heading": "What a consumer resolves",
              "paragraph": "A build that holds `GeneralTools:2.2.0` beside `GeneralTools-core` or `GeneralTools-desktop`:",
              "hash": "7eac723fbe3d"
            }
          },
          {
            "text": "A 2.x consumer keeps its one dependency line, `io.github.spartanlaboratories:GeneralTools`, and gets every class it had.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "Three modules, each in a folder and a Gradle project named after its artifact: `GeneralTools-core` (Kotlin Multiplatform: everything in `commonMain`, and `MiscJvm.kt` in `jvmMain`), `GeneralTools-desktop` (Kotlin/JVM: `UserActions.kt`) and `GeneralTools`, an umbrella without sources. Six components are published at `3.0.0`: `GeneralTools`, `GeneralTools-core`, `GeneralTools-core-jvm`, `GeneralTools-core-js`, `GeneralTools-core-wasm-js` and `GeneralTools-desktop`. · A 2.x consumer keeps its one dependency line: `io.github.spartanlaboratories:GeneralTools` brings every class it had. A web build …",
              "hash": "f01fc75cfffb"
            }
          },
          {
            "text": "The umbrella applies `java-library` and the publishing convention, and no Kotlin plugin.",
            "ref": "plan.md#what-applies-and-reads-what",
            "excerpt": {
              "ref": "plan.md#what-applies-and-reads-what",
              "heading": "What applies and reads what",
              "paragraph": "`Catalog.languageFloor` derives the language and API version from the catalog's `kotlin-floor`; two conventions read it now, so the derivation stands in one place. `RELEASE_SET` names the three modules once.",
              "hash": "90b8ba0f2b73"
            }
          },
          {
            "text": "The umbrella's two variants carry the Kotlin platform attribute `jvm`, so that a web build that asks for the umbrella is refused at the umbrella itself.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "The core and the desktop module each publish a constraint on `GeneralTools`, so that a Gradle build that still asks for 2.x gets one copy of every class.",
            "ref": "plan.md#what-a-consumer-resolves",
            "excerpt": {
              "ref": "plan.md#what-a-consumer-resolves",
              "heading": "What a consumer resolves",
              "paragraph": "A build that holds `GeneralTools:2.2.0` beside `GeneralTools-core` or `GeneralTools-desktop`:",
              "hash": "7eac723fbe3d"
            }
          },
          {
            "text": "Maven does not apply that constraint, so the README's migration notes say how a Maven build gets one copy.",
            "ref": "plan.md#what-a-consumer-resolves",
            "excerpt": {
              "ref": "plan.md#what-a-consumer-resolves",
              "heading": "What a consumer resolves",
              "paragraph": "A build that holds `GeneralTools:2.2.0` beside `GeneralTools-core` or `GeneralTools-desktop`:",
              "hash": "7eac723fbe3d"
            }
          }
        ],
        "defense": "A consumer of 2.x keeps one dependency line and gets every class it had. Keeping the coordinate also gives Gradle something to raise: the constraint in both modules makes a build that still asks for 2.x select this umbrella, so no class stands twice. It is a module of one script and no source.",
        "steps": [
          {
            "id": "umbrella",
            "what": "Add the umbrella on `java-library` and the publishing convention, with both modules in API scope and the platform attribute `jvm` on its two variants.",
            "files": [
              "GeneralTools/build.gradle.kts"
            ],
            "check": "`resolve` reads each coordinate alone and beside `GeneralTools:2.2.0`, from module files and from POMs",
            "link": "plan.md#umbrella-the-module-without-sources"
          }
        ],
        "tests": [
          "No named test set: the umbrella's script runs only in a build of the repository, and `verifyComponentSet` and the proof's `resolve` read what it publishes"
        ],
        "risks": [
          "Maven does not apply the constraint: a build that holds 2.2.0 beside a new artifact keeps two copies of the classes until it follows the migration notes",
          "A web build that declares the umbrella is refused; it declares `GeneralTools-core`"
        ],
        "source": "plan.md Requirements 2 and 4, The umbrella, What a consumer resolves",
        "link": "plan.md#the-umbrella"
      }
    },
    {
      "id": "jvm-library-convention",
      "group": "Code",
      "name": "The Kotlin/JVM convention and the shared language floor",
      "system": "build-logic",
      "where": "build-logic/, gradle/libs.versions.toml",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in `build-logic` can configure a plain Kotlin/JVM library. The three conventions serve a multiplatform one, the catalog has no alias for the Kotlin/JVM plugin, and the language floor is derived inside the one convention that reads it.",
        "evidence": [
          "`build-logic/src/main/kotlin/` — `generaltools.kotlin-multiplatform-library`, `generaltools.published-library` and `generaltools.test-sets`",
          "`gradle/libs.versions.toml:38-41` — the plugin aliases: Dokka, Kotlin Multiplatform and the publishing plugin",
          "`build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts:36` — `languageFloor`, derived in that script alone"
        ],
        "source": "plan.md, Current state",
        "link": "plan.md#current-state"
      },
      "options": [
        {
          "id": "least-convention-now",
          "name": "`generaltools.kotlin-jvm-library` in the least form the desktop module needs, with the language floor's derivation in `Catalog`, where both library conventions read it",
          "verdict": "accepted",
          "why": "The desktop module needs a convention the day it exists. The move onto the build framework (#41) replaces it, so it holds nothing more than that module uses.",
          "source": "plan.md, What stands here and what the build framework replaces",
          "link": "plan.md#what-stands-here-and-what-the-build-framework-replaces"
        },
        {
          "id": "framework-first",
          "name": "The build's move onto the build framework before the split",
          "verdict": "declined",
          "why": "The move waits for three releases of the framework, and the split needs none of them. What is written here and then replaced is one short convention.",
          "wins": "If the framework's releases were out when the split started.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`generaltools.kotlin-jvm-library` builds the desktop module, in its least form; a test now applies it and reads what it sets.",
            "state": "amended"
          },
          {
            "text": "It stands until `build-framework` (#41) replaces it.",
            "state": "as-planned"
          },
          {
            "text": "It applies the Kotlin/JVM plugin, the publishing convention and the test-set convention.",
            "state": "as-planned"
          },
          {
            "text": "`jvmToolchain(17)`, from `GeneralToolsBuild.JAVA_FLOOR`, is all that states the desktop module's Java floor.",
            "state": "as-planned"
          },
          {
            "text": "It declares `kotlin-stdlib` at the floor in API scope, and the desktop module asks for 2.2.0.",
            "state": "as-planned"
          },
          {
            "text": "Both library conventions read `Catalog.languageFloor`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "A test applies the convention and reads from the module its Java floor, its language floor, its strict explicit API and the check of its API dump.",
            "why": "Nothing held what the library conventions set: a setting could be lost and every test would still pass. `LibraryConventionsTest` reads both conventions.",
            "when": "Resolution of Quality Review 2",
            "ref": "f14e21d",
            "link": "plan.md#integrationgeneraltoolsbuildlibraryconventionstestkt-new"
          },
          {
            "what": "The build's scripts and helpers say more in comments and KDoc than the plan gives them: what each script holds, what is thrown when a file cannot be read, why the experimental parts of the Kotlin plugin are used.",
            "why": "A KDoc states all that a caller relies on, failures and threads among it. Only comments, KDoc and markers changed.",
            "when": "Document",
            "ref": "6b22a86",
            "link": "final-implementation.md#22-the-builds-files-say-more-in-comments-and-kdoc"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A new convention, `generaltools.kotlin-jvm-library`, builds the desktop module, in the least form that module needs.",
            "ref": "plan.md#what-applies-and-reads-what",
            "excerpt": {
              "ref": "plan.md#what-applies-and-reads-what",
              "heading": "What applies and reads what",
              "paragraph": "`Catalog.languageFloor` derives the language and API version from the catalog's `kotlin-floor`; two conventions read it now, so the derivation stands in one place. `RELEASE_SET` names the three modules once.",
              "hash": "90b8ba0f2b73"
            }
          },
          {
            "text": "The convention stands here until the build framework's plugin replaces it at `build-framework` (#41), because the desktop module needs one the day it exists.",
            "ref": "plan.md#what-stands-here-and-what-the-build-framework-replaces",
            "excerpt": {
              "ref": "plan.md#what-stands-here-and-what-the-build-framework-replaces",
              "heading": "What stands here and what the build framework replaces",
              "paragraph": "",
              "hash": "5e22ad5c71d7"
            }
          },
          {
            "text": "The convention applies the Kotlin/JVM plugin, the publishing convention and the test-set convention.",
            "ref": "plan.md#what-applies-and-reads-what",
            "excerpt": {
              "ref": "plan.md#what-applies-and-reads-what",
              "heading": "What applies and reads what",
              "paragraph": "`Catalog.languageFloor` derives the language and API version from the catalog's `kotlin-floor`; two conventions read it now, so the derivation stands in one place. `RELEASE_SET` names the three modules once.",
              "hash": "90b8ba0f2b73"
            }
          },
          {
            "text": "The toolchain, at Java 17, is all that states the desktop module's Java floor.",
            "ref": "plan.md#generaltoolskotlin-jvm-librarygradlekts-new",
            "excerpt": {
              "ref": "plan.md#generaltoolskotlin-jvm-librarygradlekts-new",
              "heading": "`generaltools.kotlin-jvm-library.gradle.kts` (new)",
              "paragraph": "The declared `kotlin-stdlib` is what keeps the compiler's own out of the published dependencies. `jvmToolchain` sets the class-file target and the published `org.gradle.jvm.version` of a Kotlin/JVM module, so nothing more states the floor.",
              "hash": "9293880b845d"
            }
          },
          {
            "text": "The convention declares `kotlin-stdlib` at the floor, which keeps the compiler's own out of the published dependencies.",
            "ref": "plan.md#generaltoolskotlin-jvm-librarygradlekts-new",
            "excerpt": {
              "ref": "plan.md#generaltoolskotlin-jvm-librarygradlekts-new",
              "heading": "`generaltools.kotlin-jvm-library.gradle.kts` (new)",
              "paragraph": "The declared `kotlin-stdlib` is what keeps the compiler's own out of the published dependencies. `jvmToolchain` sets the class-file target and the published `org.gradle.jvm.version` of a Kotlin/JVM module, so nothing more states the floor.",
              "hash": "9293880b845d"
            }
          },
          {
            "text": "Both library conventions read the language and API version from `Catalog.languageFloor`.",
            "ref": "plan.md#what-applies-and-reads-what",
            "excerpt": {
              "ref": "plan.md#what-applies-and-reads-what",
              "heading": "What applies and reads what",
              "paragraph": "`Catalog.languageFloor` derives the language and API version from the catalog's `kotlin-floor`; two conventions read it now, so the derivation stands in one place. `RELEASE_SET` names the three modules once.",
              "hash": "90b8ba0f2b73"
            }
          }
        ],
        "defense": "The desktop module cannot be built without a convention for a plain Kotlin/JVM library, and the build framework's own plugin arrives one unit later. So this one holds only what the desktop module needs, and the language floor both library conventions read stands once, in `Catalog`. It is build tooling, not library API.",
        "steps": [
          {
            "id": "catalog",
            "what": "Add the Kotlin/JVM plugin to the catalog and to the conventions' classpath.",
            "files": [
              "gradle/libs.versions.toml",
              "build-logic/build.gradle.kts"
            ],
            "check": "`:build-logic:test` compiles against it",
            "link": "plan.md#catalog-the-kotlinjvm-plugin"
          },
          {
            "id": "conventions",
            "what": "Add `generaltools.kotlin-jvm-library`, and have both library conventions read `Catalog.languageFloor`.",
            "files": [
              "build-logic/src/main/kotlin/generaltools.kotlin-jvm-library.gradle.kts",
              "build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts",
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Catalog.kt"
            ],
            "check": "`jars` reads every class at the language floor",
            "link": "plan.md#conventions-two-new-and-two-extended"
          }
        ],
        "tests": [
          "component: `CatalogTest` gains the language floor and the version the Kotlin plugin does not know",
          "integration: `LibraryConventionsTest` applies both library conventions and reads what they set"
        ],
        "risks": [
          "The Kotlin plugin adds the compiler's own `kotlin-stdlib` unless the module declares one, which a consumer at the floor cannot read",
          "The convention lives for one unit: `build-framework` (#41) replaces it"
        ],
        "source": "plan.md What applies and reads what, What stands here and what the build framework replaces",
        "link": "plan.md#what-applies-and-reads-what"
      }
    },
    {
      "id": "release-set",
      "group": "Code",
      "name": "One upload of the whole set",
      "system": "publication-proof-and-release-set",
      "where": "build-logic/ (`ReleaseSet.kt`, `generaltools.release-set`)",
      "gap": {
        "kind": "risk",
        "summary": "With three modules, an upload could hold a part of the release. The publishing convention gives each module upload tasks of its own and nothing ties them together, and an umbrella on Maven Central without the modules it depends on could never be withdrawn.",
        "evidence": [
          "`build-logic/src/main/kotlin/generaltools.published-library.gradle.kts:35` — `publishToMavenCentral()`, set for each module on its own",
          "`build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt` — no list of the modules that are released together"
        ],
        "source": "plan.md, Requirement 5",
        "link": "plan.md#requirements"
      },
      "options": [
        {
          "id": "stage-every-module",
          "name": "Each module's upload tasks depend on the staging tasks of the others, the modules listed once in `RELEASE_SET`, and a guard at the root refuses an invocation that would upload a part",
          "verdict": "accepted",
          "why": "An upload asked of any one module holds all three, as one deployment, and any other way in stops before the first task. A publishing module outside the list fails its configuration.",
          "source": "plan.md, One upload of the whole set",
          "link": "plan.md#one-upload-of-the-whole-set"
        },
        {
          "id": "depend-on-upload-tasks",
          "name": "Each module's upload task depends on the other modules' upload tasks",
          "verdict": "declined",
          "why": "The tasks would wait for each other, so each would wait for itself.",
          "source": "../architecture.md S16",
          "link": "../architecture.md#s16-publication-proof-and-release-set"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`GeneralToolsBuild.RELEASE_SET` names the three modules once.",
            "state": "as-planned"
          },
          {
            "text": "An upload asked of any one module registers three modules, stages six publications and uploads once, and only after `verifyComponentSet` has passed.",
            "state": "amended"
          },
          {
            "text": "Each upload task depends on the other modules' staging tasks and on no upload task.",
            "state": "as-planned"
          },
          {
            "text": "The root's convention refuses an upload of a part before its first task, and one with `--exclude-task` or `--no-rebuild` as well.",
            "state": "amended"
          },
          {
            "text": "`publish` is refused.",
            "state": "as-planned"
          },
          {
            "text": "A module that publishes and is not in the set fails its configuration, with its path and the set in the message.",
            "state": "as-planned"
          },
          {
            "text": "The repository's `Release` workflow, which rehearses for that route, names all three modules; the publish workflow is given them at the release (#31).",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "An upload runs `verifyComponentSet` before it registers or stages any module, so that a difference from the listing uploads nothing.",
            "why": "The comparison was a task of its own that an upload did not wait for, so a wrong dependency could have been uploaded for good.",
            "when": "Resolution of Quality Review 1",
            "ref": "f14e21d",
            "link": "plan.md#one-upload-of-the-whole-set"
          },
          {
            "what": "An upload with `--exclude-task` is refused as well, because Gradle would run the rest of it without a failure.",
            "why": "The option takes a publication, a module or the comparison out of an upload, and nothing fails. `requireWholeUpload` takes the place of the planned `modulesMissingFromUpload`.",
            "when": "Resolution of Quality Review 1",
            "ref": "f14e21d",
            "link": "plan.md#one-upload-of-the-whole-set"
          },
          {
            "what": "An upload with `--no-rebuild` is refused, or the option has no effect when Gradle reuses its configuration cache, so the umbrella's jars are never folded from what an earlier build left of the other modules.",
            "why": "It is the one other option of Gradle that takes tasks out of an upload that then goes through.",
            "when": "Resolution of Quality Review 2",
            "ref": "f14e21d",
            "link": "plan.md#one-upload-of-the-whole-set"
          },
          {
            "what": "`.github/workflows/release.yml` names the three modules, and a pull request that changes a module's build script or `gradle.properties` starts it.",
            "why": "The branch took `master` in, and the workflow with it. With no module named it asks the root project for a task it does not have, so every rehearsal would fail.",
            "when": "Document",
            "ref": "1a04a3f",
            "link": "final-implementation.md#21-the-release-workflow-names-the-three-modules"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`GeneralToolsBuild.RELEASE_SET` names the three modules once.",
            "ref": "plan.md#what-applies-and-reads-what",
            "excerpt": {
              "ref": "plan.md#what-applies-and-reads-what",
              "heading": "What applies and reads what",
              "paragraph": "`Catalog.languageFloor` derives the language and API version from the catalog's `kotlin-floor`; two conventions read it now, so the derivation stands in one place. `RELEASE_SET` names the three modules once.",
              "hash": "90b8ba0f2b73"
            }
          },
          {
            "text": "Each module's upload tasks depend on the other modules' staging tasks, so that an upload asked of any one module holds all three.",
            "ref": "plan.md#one-upload-of-the-whole-set",
            "excerpt": {
              "ref": "plan.md#one-upload-of-the-whole-set",
              "heading": "One upload of the whole set",
              "paragraph": "`uploadWithReleaseSet()` makes each module's `publishToMavenCentral` and `publishAndReleaseToMavenCentral` depend on the other modules' `publishAllPublicationsToMavenCentralRepository`. Each staging task brings its module's `prepareMavenCentralPublishing`, so every module is registered and the build's end uploads all of them. The dependency is on the other modules' staging tasks and never on their upload tasks, so no task waits for itself.",
              "hash": "177dbfd097eb"
            }
          },
          {
            "text": "No upload task depends on another module's upload task, so that no task waits for itself.",
            "ref": "plan.md#one-upload-of-the-whole-set",
            "excerpt": {
              "ref": "plan.md#one-upload-of-the-whole-set",
              "heading": "One upload of the whole set",
              "paragraph": "`uploadWithReleaseSet()` makes each module's `publishToMavenCentral` and `publishAndReleaseToMavenCentral` depend on the other modules' `publishAllPublicationsToMavenCentralRepository`. Each staging task brings its module's `prepareMavenCentralPublishing`, so every module is registered and the build's end uploads all of them. The dependency is on the other modules' staging tasks and never on their upload tasks, so no task waits for itself.",
              "hash": "177dbfd097eb"
            }
          },
          {
            "text": "The root's convention refuses an invocation that would upload a part of the set, before its first task runs.",
            "ref": "plan.md#one-upload-of-the-whole-set",
            "excerpt": {
              "ref": "plan.md#one-upload-of-the-whole-set",
              "heading": "One upload of the whole set",
              "paragraph": "`uploadWithReleaseSet()` makes each module's `publishToMavenCentral` and `publishAndReleaseToMavenCentral` depend on the other modules' `publishAllPublicationsToMavenCentralRepository`. Each staging task brings its module's `prepareMavenCentralPublishing`, so every module is registered and the build's end uploads all of them. The dependency is on the other modules' staging tasks and never on their upload tasks, so no task waits for itself.",
              "hash": "177dbfd097eb"
            }
          },
          {
            "text": "The lifecycle task `publish`, which would stage everything to every repository, is refused too.",
            "ref": "plan.md#one-upload-of-the-whole-set",
            "excerpt": {
              "ref": "plan.md#one-upload-of-the-whole-set",
              "heading": "One upload of the whole set",
              "paragraph": "`uploadWithReleaseSet()` makes each module's `publishToMavenCentral` and `publishAndReleaseToMavenCentral` depend on the other modules' `publishAllPublicationsToMavenCentralRepository`. Each staging task brings its module's `prepareMavenCentralPublishing`, so every module is registered and the build's end uploads all of them. The dependency is on the other modules' staging tasks and never on their upload tasks, so no task waits for itself.",
              "hash": "177dbfd097eb"
            }
          },
          {
            "text": "A module that publishes and is not in the release set fails its configuration.",
            "ref": "plan.md#one-upload-of-the-whole-set",
            "excerpt": {
              "ref": "plan.md#one-upload-of-the-whole-set",
              "heading": "One upload of the whole set",
              "paragraph": "`uploadWithReleaseSet()` makes each module's `publishToMavenCentral` and `publishAndReleaseToMavenCentral` depend on the other modules' `publishAllPublicationsToMavenCentralRepository`. Each staging task brings its module's `prepareMavenCentralPublishing`, so every module is registered and the build's end uploads all of them. The dependency is on the other modules' staging tasks and never on their upload tasks, so no task waits for itself.",
              "hash": "177dbfd097eb"
            }
          },
          {
            "text": "On the organization's publish workflow, which runs no upload task, the set is whole when the workflow is given all three modules.",
            "ref": "plan.md#one-upload-of-the-whole-set",
            "excerpt": {
              "ref": "plan.md#one-upload-of-the-whole-set",
              "heading": "One upload of the whole set",
              "paragraph": "`uploadWithReleaseSet()` makes each module's `publishToMavenCentral` and `publishAndReleaseToMavenCentral` depend on the other modules' `publishAllPublicationsToMavenCentralRepository`. Each staging task brings its module's `prepareMavenCentralPublishing`, so every module is registered and the build's end uploads all of them. The dependency is on the other modules' staging tasks and never on their upload tasks, so no task waits for itself.",
              "hash": "177dbfd097eb"
            }
          }
        ],
        "defense": "What is uploaded to Maven Central stays for good, so an umbrella without the modules it depends on must not be possible by calling the wrong task. The set stands in one list, each module's upload stages the others, and a guard at the root stops an invocation that would upload less, before its first task. It is build configuration and touches no published file.",
        "steps": [
          {
            "id": "helpers",
            "what": "Add `RELEASE_SET`, the wiring of one upload and the question the guard asks.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/ReleaseSet.kt"
            ],
            "check": "`RequireWholeUploadTest` and `ReleaseSetWiringTest`",
            "link": "plan.md#releasesetkt-new"
          },
          {
            "id": "conventions",
            "what": "Have the publishing convention join the set, and add the root's release-set convention with the guard.",
            "files": [
              "build-logic/src/main/kotlin/generaltools.published-library.gradle.kts",
              "build-logic/src/main/kotlin/generaltools.release-set.gradle.kts"
            ],
            "check": "`uploads` reads from dry runs what an upload of each module would hold",
            "link": "plan.md#generaltoolsrelease-setgradlekts-new"
          }
        ],
        "tests": [
          "deterministic: `RequireWholeUploadTest`, the guard on lists of tasks",
          "integration: `ReleaseSetWiringTest`, the upload, the comparison before it and the guard's hook on configured projects"
        ],
        "risks": [
          "The publishing plugin could rename a task the set names; the names stand in `ReleaseSet.kt` alone, and a missing one fails the configuration or the upload",
          "The organization's publish workflow runs no upload task, so the guard does not see it: it is given the three modules and the six coordinates",
          "Every module has `dropMavenCentralDeployment`, so it is asked of one module by its path"
        ],
        "source": "plan.md Requirement 5, One upload of the whole set",
        "link": "plan.md#one-upload-of-the-whole-set"
      }
    },
    {
      "id": "component-listing",
      "group": "Code",
      "name": "The component listing and `verifyComponentSet`",
      "system": "publication-proof-and-release-set",
      "where": "gradle/component-set.txt, build-logic/ (`ComponentSet.kt`)",
      "gap": {
        "kind": "missing",
        "summary": "No task compares what is published with what is meant to be. The rehearsal repository shows the files a release would hold, and a missing component, dependency, constraint, signature or page in it is found only by reading it.",
        "evidence": [
          "`build-logic/src/main/kotlin/generaltools.published-library.gradle.kts:63-87` — the rehearsal repository: it is emptied and written, and nothing reads it",
          "`gradle/` — the version catalog and the wrapper, no listing of the components"
        ],
        "source": "plan.md, Requirement 5",
        "link": "plan.md#requirements"
      },
      "options": [
        {
          "id": "written-listing",
          "name": "`gradle/component-set.txt`, written by hand from the design, one fact a line, and a root task that publishes every module to the rehearsal repository and compares the two in both directions",
          "verdict": "accepted",
          "why": "What is published becomes a text that is reviewed line by line, and a difference in either direction fails with the lines that are missing or too many.",
          "source": "plan.md, The component listing",
          "link": "plan.md#the-component-listing"
        },
        {
          "id": "generated-listing",
          "name": "A listing generated from the published output",
          "verdict": "declined",
          "why": "It would agree with whatever was published, so it could check nothing.",
          "source": "plan.md, The component listing",
          "link": "plan.md#the-component-listing"
        },
        {
          "id": "listing-in-check",
          "name": "The comparison as a part of `check`",
          "verdict": "declined",
          "why": "Publishing signs, and CI has no signing key, so CI could not run it. It stays a task of its own that a rehearsal or an upload runs.",
          "wins": "If the comparison needed no signatures.",
          "source": "plan.md, The component listing",
          "link": "plan.md#the-component-listing"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`gradle/component-set.txt` states the six components, one fact a line.",
            "state": "as-planned"
          },
          {
            "text": "`verifyComponentSet` publishes every module to the rehearsal repository and fails on a difference in either direction, and on a line that stands twice.",
            "state": "amended"
          },
          {
            "text": "The listing was written by hand from the design and reviewed line by line.",
            "state": "as-planned"
          },
          {
            "text": "It stands outside `check`, and an upload runs it by itself. A release through the organization's workflow runs it first, by hand.",
            "state": "amended"
          },
          {
            "text": "It names no line that only `build-framework` (#41) brings.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "A line that stands twice in the listing fails the task as well.",
            "why": "The comparison was one of sets, so a repeated line passed unseen.",
            "when": "Resolution of Quality Review 1",
            "ref": "f14e21d",
            "link": "plan.md#the-component-listing"
          },
          {
            "what": "The organization's publish workflow does not run the comparison, so a release runs `verifyComponentSet` before it.",
            "why": "That workflow uploads files that `publishToMavenLocal` made and runs no upload task of this build.",
            "when": "Document",
            "ref": "6b22a86",
            "link": "plan.md#interfaces-with-sibling-units"
          },
          {
            "what": "A run of `verifyComponentSet` in CI, with a throwaway signing key made for it, is left to `release` (#31).",
            "why": "The task only looks for a signature beside each file, so a key made for the run may do. Nobody has tried it, and how the build signs is settled with `build-framework` first.",
            "when": "Document",
            "ref": "6b22a86",
            "link": "plan.md#what-cannot-be-automated"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`gradle/component-set.txt` states what the modules publish, one fact a line.",
            "ref": "plan.md#the-component-listing",
            "excerpt": {
              "ref": "plan.md#the-component-listing",
              "heading": "The component listing",
              "paragraph": "`gradle/component-set.txt` states what is published, one fact a line, each opening with the component's name. `verifyComponentSet` publishes every module to the rehearsal repository and compares the two, in either direction. The order of the lines is free, and each stands once: a repeated line fails too.",
              "hash": "caeb1414765e"
            }
          },
          {
            "text": "`verifyComponentSet` publishes every module to the rehearsal repository and fails on any difference from the listing.",
            "ref": "plan.md#the-component-listing",
            "excerpt": {
              "ref": "plan.md#the-component-listing",
              "heading": "The component listing",
              "paragraph": "`gradle/component-set.txt` states what is published, one fact a line, each opening with the component's name. `verifyComponentSet` publishes every module to the rehearsal repository and compares the two, in either direction. The order of the lines is free, and each stands once: a repeated line fails too.",
              "hash": "caeb1414765e"
            }
          },
          {
            "text": "The listing is written by hand, never generated from the output it checks.",
            "ref": "plan.md#the-component-listing",
            "excerpt": {
              "ref": "plan.md#the-component-listing",
              "heading": "The component listing",
              "paragraph": "`gradle/component-set.txt` states what is published, one fact a line, each opening with the component's name. `verifyComponentSet` publishes every module to the rehearsal repository and compares the two, in either direction. The order of the lines is free, and each stands once: a repeated line fails too.",
              "hash": "caeb1414765e"
            }
          },
          {
            "text": "`verifyComponentSet` stands outside `check`, because publishing signs and CI has no signing key.",
            "ref": "plan.md#the-component-listing",
            "excerpt": {
              "ref": "plan.md#the-component-listing",
              "heading": "The component listing",
              "paragraph": "`gradle/component-set.txt` states what is published, one fact a line, each opening with the component's name. `verifyComponentSet` publishes every module to the rehearsal repository and compares the two, in either direction. The order of the lines is free, and each stands once: a repeated line fails too.",
              "hash": "caeb1414765e"
            }
          },
          {
            "text": "The listing names no line that only `build-framework` (#41) brings.",
            "ref": "plan.md#the-component-listing",
            "excerpt": {
              "ref": "plan.md#the-component-listing",
              "heading": "The component listing",
              "paragraph": "`gradle/component-set.txt` states what is published, one fact a line, each opening with the component's name. `verifyComponentSet` publishes every module to the rehearsal repository and compares the two, in either direction. The order of the lines is free, and each stands once: a repeated line fails too.",
              "hash": "caeb1414765e"
            }
          }
        ],
        "defense": "What is published becomes a text that a reader can review and a task can hold the build to. It is written by hand from the design, because a listing made from the output would agree with any output. It is one text file, one helper file and one root task.",
        "steps": [
          {
            "id": "helpers",
            "what": "Add the reader of a repository in Maven layout and its comparison with the listing.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/ComponentSet.kt"
            ],
            "check": "`ComponentSetTest` runs it on repositories written to disk",
            "link": "plan.md#componentsetkt-new"
          },
          {
            "id": "listing",
            "what": "Write the listing from the design, and register `verifyComponentSet` at the root.",
            "files": [
              "gradle/component-set.txt",
              "build-logic/src/main/kotlin/generaltools.release-set.gradle.kts"
            ],
            "check": "`full-build` finds the publications equal to it",
            "link": "plan.md#gradlecomponent-settxt-new"
          }
        ],
        "tests": [
          "integration: `ComponentSetTest`, 13 cases on real files",
          "integration: `ReleaseSetWiringTest`, the task publishes every module first and compares",
          "deterministic: `DocumentedFoldersTest`, which folders of a javadoc jar document something"
        ],
        "risks": [
          "A compiler bump changes the web artifacts' standard library, and the task fails until the listing names it",
          "CI does not run the comparison, so a difference shows when the maintainer runs it or an upload",
          "A `-SNAPSHOT` version cannot be uploaded: its files are named by their time, and the listing finds none of them"
        ],
        "source": "plan.md Requirement 5, The component listing",
        "link": "plan.md#the-component-listing"
      }
    },
    {
      "id": "folded-jars",
      "group": "Code",
      "name": "The aggregate API reference and the umbrella's jars",
      "system": "api-reference-jars",
      "where": "build.gradle.kts (new at the root), GeneralTools/build.gradle.kts, build-logic/ (`Archives.kt`)",
      "gap": {
        "kind": "missing",
        "summary": "Nothing makes one API reference or one sources jar out of several modules. The umbrella has no source of its own to fill either jar from, and Dokka renders an aggregate without a single declaration, with no failure, when the Kotlin plugins are missing from the root script.",
        "evidence": [
          "`build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts:92-99` — the jars of the one module, made from its own sources and its own reference",
          "`build.gradle.kts` — the library's own script stands at the root, so there is no aggregator"
        ],
        "source": "plan.md, Facts the design rests on",
        "link": "plan.md#facts-the-design-rests-on"
      },
      "options": [
        {
          "id": "folded-and-counted",
          "name": "The root aggregates both modules' reference; the umbrella's javadoc jar is that aggregate and its sources jar is folded from the archives the modules publish, each checked for the pages and the files it must hold",
          "verdict": "accepted",
          "why": "A 2.x consumer keeps the sources and the reference behind its one dependency, and a page or a file that goes missing fails the task that makes the jar.",
          "source": "plan.md, The umbrella",
          "link": "plan.md#the-umbrella"
        },
        {
          "id": "dokka-in-check",
          "name": "The API reference made in every `check`",
          "verdict": "declined",
          "why": "It would catch a broken link on every push, at the cost of a Dokka run on every build. The build framework's publishing plugin runs one, so it comes with #41.",
          "wins": "If the build were on the framework already.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The umbrella's sources jar is folded from the sources archives that the two modules publish, without their `META-INF`.",
            "state": "as-planned"
          },
          {
            "text": "Two files at one path fail the jar by Gradle's own default; the script sets no strategy for duplicates.",
            "state": "amended"
          },
          {
            "text": "The jar's Kotlin files are counted against the modules' source folders: 19.",
            "state": "as-planned"
          },
          {
            "text": "Both `assemble` and `check` build the sources jar, so a dropped file fails `./gradlew build` in CI and a run of `check` alone.",
            "state": "amended"
          },
          {
            "text": "The umbrella's javadoc jar holds Dokka's aggregate of both modules.",
            "state": "as-planned"
          },
          {
            "text": "It fails without a page of each module.",
            "state": "as-planned"
          },
          {
            "text": "A rehearsal or an upload builds it, and `check` does not.",
            "state": "as-planned"
          },
          {
            "text": "The root makes the same reference in `build/dokka/html`, and fails without a page of each module.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The umbrella's script sets no strategy for duplicates: two files at one path fail the sources jar by Gradle's own default.",
            "why": "Gradle already fails an archive that would hold two files at one path, so the planned setting stated its default again.",
            "when": "Resolution",
            "ref": "f14e21d",
            "link": "plan.md#the-umbrella"
          },
          {
            "what": "`assemble` builds the sources jar too, and that is what makes CI count its files; `check` builds it for a run of `check` alone.",
            "why": "The plan gave `check` as the reason that CI sees a dropped file. The build is the same; its reason is stated whole.",
            "when": "Resolution",
            "ref": "f14e21d",
            "link": "plan.md#the-umbrella"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The umbrella's sources jar is folded from the sources archives that the two modules publish.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "A file name that occurs twice fails the sources jar, because the modules share packages.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "The number of Kotlin files in the sources jar has to equal the number in the modules' source folders.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "`check` builds the sources jar, so a dropped file fails CI.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "The umbrella's javadoc jar holds Dokka's aggregate of both modules.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "The javadoc jar fails unless it holds a page of each module.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "A rehearsal or an upload builds the javadoc jar, and `check` does not.",
            "ref": "plan.md#the-umbrella",
            "excerpt": {
              "ref": "plan.md#the-umbrella",
              "heading": "The umbrella",
              "paragraph": "`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.",
              "hash": "2314b9a0069c"
            }
          },
          {
            "text": "The root project holds one API reference of both modules, with a check that it has pages of each.",
            "ref": "plan.md#the-aggregator",
            "excerpt": {
              "ref": "plan.md#the-aggregator",
              "heading": "The aggregator",
              "paragraph": "The root publishes nothing. It holds Dokka's aggregate of both modules, with `failOnWarning` and a check that the output holds pages of both, and it applies the release-set convention.",
              "hash": "b18fd6eb2156"
            }
          }
        ],
        "defense": "Maven Central asks a sources and a javadoc jar of every component, and the umbrella has no source to make them from. Both are therefore made from the two modules, and each is checked, because an empty reference and a dropped source file fail nothing by themselves.",
        "steps": [
          {
            "id": "helpers",
            "what": "Add the two checks, of a reference's pages and of the number of folded sources.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Archives.kt"
            ],
            "check": "`ArchivesTest` sees each of them fail",
            "link": "plan.md#archiveskt-new"
          },
          {
            "id": "umbrella",
            "what": "Fold the sources jar from the archives the modules publish, and fill the javadoc jar with Dokka's aggregate.",
            "files": [
              "GeneralTools/build.gradle.kts"
            ],
            "check": "`full-build` passes the count of 19 sources and the page check",
            "link": "plan.md#generaltoolsbuildgradlekts-new"
          },
          {
            "id": "root",
            "what": "Make the root script the aggregator of the one API reference, with its page check.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "`probes` breaks each of the three wirings and reads the failure",
            "link": "plan.md#root-the-aggregator"
          }
        ],
        "tests": [
          "integration: `ArchivesTest`, both checks on real folders and jars",
          "deterministic: `DocumentedFoldersTest`"
        ],
        "risks": [
          "Dokka renders an empty aggregate without a failure if a Kotlin plugin leaves the root's `plugins` block; the page check stops it",
          "The wiring of the three checks stands in scripts that no test applies"
        ],
        "source": "plan.md Requirement 6, The umbrella, The aggregator",
        "link": "plan.md#the-umbrella"
      }
    },
    {
      "id": "api-dumps",
      "group": "Code",
      "name": "An API dump for each module",
      "system": "api-proof-harness",
      "where": "GeneralTools-core/api/, GeneralTools-desktop/api/, .gitattributes",
      "gap": {
        "kind": "missing",
        "summary": "The JVM API is one dump at the root. Two modules need one each, so that a class that moves between them shows as a change, and the line-ending rule matches the root folder alone.",
        "evidence": [
          "`api/GeneralTools.api`, `api/GeneralTools.klib.api` — the dumps of the one module",
          "`.gitattributes:2` — `api/*.api`, which matches no dump in a module's folder"
        ],
        "source": "plan.md, Current state",
        "link": "plan.md#current-state"
      },
      "options": [
        {
          "id": "dump-per-module",
          "name": "Each library module commits its own dumps, the two JVM ones together holding today's lines, and `.gitattributes` matches them in every module's folder",
          "verdict": "accepted",
          "why": "Which dump a class is in is a fact the release fixes, so it is committed and reviewed for each module. The umbrella has no declaration and gets no dump.",
          "source": "../architecture.md S2",
          "link": "../architecture.md#s2-api-proof-harness"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The core holds its JVM and klib dumps in `GeneralTools-core/api/`, and the desktop module its JVM dump in `GeneralTools-desktop/api/`.",
            "state": "as-planned"
          },
          {
            "text": "The block of `UserActionsKt` stands in the desktop module's dump, and the two JVM dumps together are the former one.",
            "state": "as-planned"
          },
          {
            "text": "The klib dump differs in the library's unique name alone.",
            "state": "as-planned"
          },
          {
            "text": "A script divided the dump, its last empty line kept.",
            "state": "as-planned"
          },
          {
            "text": "`updateKotlinAbi` was not run, and `checkKotlinAbi` passes on both modules.",
            "state": "as-planned"
          },
          {
            "text": "`.gitattributes` matches `**/api/*.api`.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each module with code keeps its API dumps in its own `api/` folder.",
            "ref": "plan.md#the-layout",
            "excerpt": {
              "ref": "plan.md#the-layout",
              "heading": "The layout",
              "paragraph": "The finished repository, down to the files this change adds or moves:",
              "hash": "0c313ad7ae26"
            }
          },
          {
            "text": "The block of `UserActionsKt` moves from the core's JVM dump into the desktop module's.",
            "ref": "plan.md#dumps-divide-the-api-dump",
            "excerpt": {
              "ref": "plan.md#dumps-divide-the-api-dump",
              "heading": "`dumps`: divide the API dump",
              "paragraph": "The block of `UserActionsKt` moves from the core's JVM dump into the desktop's, and the klib dump takes the library's new unique name. A script does it, not a text editor: every dump ends with an empty line, `checkKotlinAbi` fails without it (it prints `<<<ABI has changed>>>` and one added empty line), and a code block on a page cannot show it. From the repository root:",
              "hash": "8956ffc224c9"
            }
          },
          {
            "text": "The klib dump changes in the library's unique name alone.",
            "ref": "plan.md#the-checks",
            "excerpt": {
              "ref": "plan.md#the-checks",
              "heading": "The checks",
              "paragraph": "Save the script below as `$S/proof.sh` and the two files of the resolution build as `$S/resolve/settings.gradle.kts` and `$S/resolve/build.gradle.kts`, all with LF line endings, after `mkdir -p \"$S/resolve/module-files\" \"$S/resolve/poms\"`. Then:",
              "hash": "06f4981e4e04"
            }
          },
          {
            "text": "A script divides the dump, because `checkKotlinAbi` fails on a dump without its last empty line.",
            "ref": "plan.md#dumps-divide-the-api-dump",
            "excerpt": {
              "ref": "plan.md#dumps-divide-the-api-dump",
              "heading": "`dumps`: divide the API dump",
              "paragraph": "The block of `UserActionsKt` moves from the core's JVM dump into the desktop's, and the klib dump takes the library's new unique name. A script does it, not a text editor: every dump ends with an empty line, `checkKotlinAbi` fails without it (it prints `<<<ABI has changed>>>` and one added empty line), and a code block on a page cannot show it. From the repository root:",
              "hash": "8956ffc224c9"
            }
          },
          {
            "text": "`updateKotlinAbi` is not run, so that `checkKotlinAbi` compares the divided dumps with the code.",
            "ref": "plan.md#dumps-divide-the-api-dump",
            "excerpt": {
              "ref": "plan.md#dumps-divide-the-api-dump",
              "heading": "`dumps`: divide the API dump",
              "paragraph": "The block of `UserActionsKt` moves from the core's JVM dump into the desktop's, and the klib dump takes the library's new unique name. A script does it, not a text editor: every dump ends with an empty line, `checkKotlinAbi` fails without it (it prints `<<<ABI has changed>>>` and one added empty line), and a code block on a page cannot show it. From the repository root:",
              "hash": "8956ffc224c9"
            }
          },
          {
            "text": "The `.gitattributes` pattern follows the dumps into the modules' folders, so that they stay LF there.",
            "ref": "plan.md#gitattributes",
            "excerpt": {
              "ref": "plan.md#gitattributes",
              "heading": "`.gitattributes`",
              "paragraph": "The pattern follows the dumps into the modules' folders, and the comment states what the rule is for.",
              "hash": "e5971d78f78a"
            }
          }
        ],
        "defense": "The dumps are the proof that no declaration changed, so they are divided by a script and never written anew: a dump made from the split code would agree with whatever the split did. The two JVM dumps together are the former one.",
        "steps": [
          {
            "id": "dumps",
            "what": "Divide the JVM dump between the two modules with a script, and change the library's unique name in the klib dump.",
            "files": [
              "GeneralTools-core/api/GeneralTools-core.api",
              "GeneralTools-core/api/GeneralTools-core.klib.api",
              "GeneralTools-desktop/api/GeneralTools-desktop.api"
            ],
            "check": "`checkKotlinAbi` compares both modules' dumps with their code",
            "link": "plan.md#dumps-divide-the-api-dump"
          },
          {
            "id": "attributes",
            "what": "Match the dumps in every module's folder.",
            "files": [
              ".gitattributes"
            ],
            "check": "The dumps stay LF after the move",
            "link": "plan.md#attributes-the-dumps-line-endings"
          }
        ],
        "tests": [
          "No named test set: `checkKotlinAbi` runs in every module's `check`, and the proof's `api-dumps` compares them with the former dumps",
          "integration: `LibraryConventionsTest` reads that both library conventions check their dump"
        ],
        "risks": [
          "`core.autocrlf` could rewrite a dump in its new folder; the pattern `**/api/*.api` keeps it LF"
        ],
        "source": "plan.md Requirement 3, dumps, .gitattributes",
        "link": "plan.md#dumps-divide-the-api-dump"
      }
    },
    {
      "id": "build-logic-tests",
      "group": "Tests",
      "name": "Tests of the helpers and the wiring",
      "system": "build-logic",
      "where": "build-logic/src/test/",
      "gap": {
        "kind": "missing",
        "summary": "`build-logic` has 29 tests in six classes, and none can cover what this change adds: the upload set, the listing's reader, the checks of the jars and the shared language floor do not exist yet.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/` — the catalog, the test-set parsing and tasks, and the rehearsal repository"
        ],
        "source": "plan.md, Test plan",
        "link": "plan.md#tests"
      },
      "options": [
        {
          "id": "helpers-and-wiring",
          "name": "Tests of the plain functions, of the checks on real files, and of the wiring on configured projects: five new classes and two changed",
          "verdict": "accepted",
          "why": "Each check has a test that sees it fail. What a configured project cannot show, a real task graph, the proof reads once.",
          "source": "plan.md, Tests",
          "link": "plan.md#tests"
        },
        {
          "id": "testkit-harness",
          "name": "A TestKit harness that builds sample projects with the conventions",
          "verdict": "declined",
          "why": "The published listing and the comparison with the single module already prove the published shape. The harness is left to #12.",
          "source": "plan.md, Non-goals",
          "link": "plan.md#non-goals"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The helpers for the release set, the jar and page checks and the listing each have tests in `build-logic`, which has 69 in 12 classes.",
            "state": "as-planned"
          },
          {
            "text": "Each check on the jars, on the listing and on an upload has a test that sees it fail.",
            "state": "amended"
          },
          {
            "text": "The wiring is tested on `ProjectBuilder` projects named after the three modules, the guard's hook and the comparison's own action among it.",
            "state": "amended"
          },
          {
            "text": "No TestKit harness was added.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "A test runs the action of `verifyComponentSet` on a repository that differs from its listing.",
            "why": "A test read what the task depends on, and none that it compares.",
            "when": "Resolution",
            "ref": "f14e21d",
            "link": "plan.md#integrationgeneraltoolsbuildreleasesetwiringtestkt-new"
          },
          {
            "what": "The guard's hook is tested by handing the root's task graph the tasks of an upload, through types that are internal to Gradle.",
            "why": "The guard was tested as a function alone, so losing its hook would have failed no test.",
            "when": "Resolution of Quality Review 2",
            "ref": "f14e21d",
            "link": "plan.md#integrationgeneraltoolsbuildreleasesetwiringtestkt-new"
          },
          {
            "what": "Both library conventions are applied in one test class, on mocks of the version catalog and of the included `build-logic`.",
            "why": "What the conventions set was held by no test. It makes six new classes, where five were planned.",
            "when": "Resolution of Quality Review 2",
            "ref": "f14e21d",
            "link": "plan.md#integrationgeneraltoolsbuildlibraryconventionstestkt-new"
          },
          {
            "what": "The wiring of the three jar and page checks has no committed test, because it stands in scripts that run only in a build of the repository.",
            "why": "The proof breaks each wiring once and reads the failure; the gap is stated in the consequences.",
            "when": "Resolution",
            "ref": "f14e21d",
            "link": "plan.md#what-cannot-be-automated"
          },
          {
            "what": "Three tests of the helpers cover one more case each.",
            "why": "Quality Review 3 named three edges that they left out.",
            "when": "Correction of Quality Review 3",
            "ref": "f14e21d",
            "link": "final-implementation.md#1-what-was-built"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The helpers for the release set, the jar and page checks and the component listing each have tests in `build-logic`.",
            "ref": "plan.md#tests",
            "excerpt": {
              "ref": "plan.md#tests",
              "heading": "Tests",
              "paragraph": "Paths are below `build-logic/src/test/kotlin/com/spartanlabs/testing/`, packages below `com.spartanlabs.testing`, unless a row gives the whole path.",
              "hash": "77f29e8439b7"
            }
          },
          {
            "text": "Each check on the jars and on the listing has a test that sees it fail.",
            "ref": "plan.md#tests",
            "excerpt": {
              "ref": "plan.md#tests",
              "heading": "Tests",
              "paragraph": "Paths are below `build-logic/src/test/kotlin/com/spartanlabs/testing/`, packages below `com.spartanlabs.testing`, unless a row gives the whole path.",
              "hash": "77f29e8439b7"
            }
          },
          {
            "text": "The wiring of the upload and of `verifyComponentSet` is tested on `ProjectBuilder` projects named after the three modules.",
            "ref": "plan.md#integrationgeneraltoolsbuildreleasesetwiringtestkt-new",
            "excerpt": {
              "ref": "plan.md#integrationgeneraltoolsbuildreleasesetwiringtestkt-new",
              "heading": "`integration/generaltools/build/ReleaseSetWiringTest.kt` (new)",
              "paragraph": "The conventions applied by their ids to `ProjectBuilder` projects named after the three modules. The comparison is run as the task's own action, on a repository and a listing below the root's folder. The guard's hook runs when the test hands the root's task graph a plan that holds the modules' own tasks.",
              "hash": "ef4a2ed26929"
            }
          },
          {
            "text": "No TestKit harness is added, because the published listing and the comparison with the single module prove the published shape.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's own setting and guard (`-Xjdk-release`, `verifyJavaFloor`; #23), the root POM for plain Maven (#17), the POM's repository address (#40), the annotation from `markers-core`, the Gradle wrapper, and the toolchain and its resolver: `build-framework`. `jvmToolchain(17)` and the resolver stay as they are. · What a plain Maven build that declares `GeneralTools-core` alone resolves until then: one jar without a class. Such a build has to declare `GeneralTools-core-jvm`. Nothing is released from the integration branch in that state. · Source changes: no KDoc, import, log line or test …",
              "hash": "418ebe87fd71"
            }
          }
        ],
        "defense": "The checks this change adds are what stands between a mistake and a release that cannot be withdrawn, so each of them has a test that sees it fail. Plain functions are tested on values, checks on real files, and the wiring on configured projects; the published shape itself is proved by the listing and by the comparison with the single module.",
        "steps": [
          {
            "id": "tests",
            "what": "Test the helpers, the checks and the wiring, on projects named after the three modules.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/generaltools/build/CatalogTest.kt"
            ],
            "check": "`own-tests`: `./gradlew :build-logic:test`",
            "link": "plan.md#tests-the-helpers-and-the-wiring"
          }
        ],
        "tests": [
          "deterministic: `DocumentedFoldersTest`, `RequireWholeUploadTest`",
          "integration: `ArchivesTest`, `ComponentSetTest`, `LibraryConventionsTest`, `ReleaseSetWiringTest`, and `RehearsalWiringTest` on projects named after the modules",
          "component: `CatalogTest`"
        ],
        "risks": [
          "Two test classes use types that are internal to Gradle, so an update of the wrapper may have to adapt them",
          "No test applies the scripts of the root and the umbrella"
        ],
        "source": "plan.md Test plan",
        "link": "plan.md#tests"
      }
    },
    {
      "id": "desktop-tests",
      "group": "Tests",
      "name": "The desktop module's tests",
      "system": "test-suite",
      "where": "GeneralTools-desktop/src/test/",
      "gap": {
        "kind": "missing",
        "summary": "The 15 tests of `UserActions` run in the library's one JVM test source set. They read log events through a helper and a logback configuration that the core's tests need as well, and a module of its own has neither.",
        "evidence": [
          "`src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsTest.kt`, `UserActionsLoggingTest.kt` — the 15 tests",
          "`src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/LogCapture.kt`, `src/jvmTest/resources/logback-test.xml` — what they share with the core's tests"
        ],
        "source": "plan.md, Current state",
        "link": "plan.md#current-state"
      },
      "options": [
        {
          "id": "own-copies",
          "name": "The two test classes move unchanged, beside copies of `LogCapture.kt` and `logback-test.xml`",
          "verdict": "accepted",
          "why": "Each module's tests stand alone. The cost is that a change to one copy has to be made to both.",
          "source": "plan.md, Logging",
          "link": "plan.md#logging"
        },
        {
          "id": "test-fixtures-module",
          "name": "A shared test-fixtures module",
          "verdict": "declined",
          "why": "For about 40 lines it is a fourth project, and one that has to be kept out of the release set.",
          "source": "plan.md, Logging",
          "link": "plan.md#logging"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`UserActionsTest` and `UserActionsLoggingTest` stand in the desktop module unchanged, and all 15 tests pass there.",
            "state": "as-planned"
          },
          {
            "text": "The desktop module's tests have copies of the core's `LogCapture` and `logback-test.xml`, equal to them; both copies of `LogCapture` say more in their comments than before.",
            "state": "amended"
          },
          {
            "text": "No shared test-fixtures module was added.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`LogCapture.kt` says more in both modules: its imports stand in a region, `events` is stated to be a live record that is not synchronized, and `attach` names what it takes and returns.",
            "why": "The desktop module's copy is a new file, which the documentation standard holds for in full, and the core's changes with it so that the two stay equal.",
            "when": "Document",
            "ref": "6b22a86",
            "link": "final-implementation.md#23-logcapturekt-says-more-in-both-modules"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`UserActionsTest` and `UserActionsLoggingTest` move to the desktop module with their content unchanged.",
            "ref": "plan.md#desktop-core-renames-move-the-files",
            "excerpt": {
              "ref": "plan.md#desktop-core-renames-move-the-files",
              "heading": "`desktop`, `core`, `renames`: move the files",
              "paragraph": "From the repository root:",
              "hash": "65443c4481c2"
            }
          },
          {
            "text": "The desktop module's tests get copies of the core's `LogCapture` and `logback-test.xml`, because each module's tests stand alone.",
            "ref": "plan.md#logging",
            "excerpt": {
              "ref": "plan.md#logging",
              "heading": "Logging",
              "paragraph": "The change adds no log event: a failed check is an exception with its text. The line `Test levels selected: [...]` is printed once for each library module, so twice. The desktop module's tests read log events, so they need logback at TRACE for `com.spartanlabs` and a `LogCapture` of their own, both copies of the core's: each module's tests stand alone, and a shared test-fixtures module for about 40 lines would be a fourth project that has to be kept out of the release set.",
              "hash": "6e2d68466a24"
            }
          },
          {
            "text": "No shared test-fixtures module is added, because it would be a fourth project to keep out of the release set.",
            "ref": "plan.md#logging",
            "excerpt": {
              "ref": "plan.md#logging",
              "heading": "Logging",
              "paragraph": "The change adds no log event: a failed check is an exception with its text. The line `Test levels selected: [...]` is printed once for each library module, so twice. The desktop module's tests read log events, so they need logback at TRACE for `com.spartanlabs` and a `LogCapture` of their own, both copies of the core's: each module's tests stand alone, and a shared test-fixtures module for about 40 lines would be a fourth project that has to be kept out of the release set.",
              "hash": "6e2d68466a24"
            }
          }
        ],
        "defense": "The tests move with the code they test and stay as they are, so that a pass means what it meant. About forty lines of support are copied, because sharing them would take a fourth project that is never released.",
        "steps": [
          {
            "id": "desktop",
            "what": "Move the two test classes of `UserActions`.",
            "files": [
              "GeneralTools-desktop/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/"
            ],
            "check": "`renames` reads them as pure renames",
            "link": "plan.md#desktop-core-renames-move-the-files"
          },
          {
            "id": "support",
            "what": "Copy `LogCapture.kt` and `logback-test.xml` into the desktop module's tests.",
            "files": [
              "GeneralTools-desktop/src/test/"
            ],
            "check": "`levels`: the integration set runs all 15 tests there",
            "link": "plan.md#logcapturekt-and-logback-testxml-new"
          }
        ],
        "tests": [
          "integration: `UserActionsTest` and `UserActionsLoggingTest`, 15 tests, moved"
        ],
        "risks": [
          "A change to `LogCapture` or `logback-test.xml` has to be made in both modules"
        ],
        "source": "plan.md Logging, The moves",
        "link": "plan.md#logging"
      }
    },
    {
      "id": "split-proof",
      "group": "Tests",
      "name": "The proof against the single module",
      "system": "publication-proof-and-release-set",
      "where": "a procedure, outside the repository",
      "gap": {
        "kind": "risk",
        "summary": "The split must change nothing in the library, and no test shows that it does not. A test runs against the tree it is in, while a lost class, a lost source or a changed dependency shows only against what the one module published before.",
        "evidence": [
          "`architecture.md` §11.3 — what the API dumps cannot show of the published shape"
        ],
        "source": "../architecture.md §11.3",
        "link": "../architecture.md#113-break-ledger-and-proof"
      },
      "options": [
        {
          "id": "before-and-after",
          "name": "A procedure: what the one module builds, tests and publishes is kept before the first move, and compared with the three modules' dumps, classes, sources, metadata and tests after the last",
          "verdict": "accepted",
          "why": "It compares the published files themselves, resolves them as a consumer does, and breaks three wirings to see their checks fail.",
          "source": "plan.md, The proof",
          "link": "plan.md#the-proof"
        },
        {
          "id": "committed-comparison",
          "name": "The comparison as a committed test",
          "verdict": "declined",
          "why": "It needs the state before the change, which no later checkout has.",
          "source": "plan.md, What cannot be automated",
          "link": "plan.md#what-cannot-be-automated"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "What the one module built, tested and published was kept outside the repository before the first move.",
            "state": "as-planned"
          },
          {
            "text": "The script compared the dumps, the metadata, the classes, the sources and the tests, and every check saw what the plan expects.",
            "state": "as-planned"
          },
          {
            "text": "What each coordinate gives was read from module files and from POMs alone, and is what the plan lists.",
            "state": "as-planned"
          },
          {
            "text": "Uploads were read from dry runs: each registers three modules and stages six publications. Nothing was uploaded.",
            "state": "as-planned"
          },
          {
            "text": "Each of the three wirings, broken on purpose, failed with its own message, and so did a desktop declaration without its visibility.",
            "state": "amended"
          },
          {
            "text": "The comparison is a procedure in the plan and no committed test.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "One declaration of the desktop module loses its visibility on purpose, to see the strict explicit API stop it.",
            "why": "The proof had to show that the new Kotlin/JVM convention holds the desktop module to it as well.",
            "when": "Resolution",
            "ref": "f14e21d",
            "link": "plan.md#the-checks"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "What the one module builds, tests and publishes is kept outside the repository before any file moves.",
            "ref": "plan.md#before-the-split-build-keep",
            "excerpt": {
              "ref": "plan.md#before-the-split-build-keep",
              "heading": "Before the split: `build`, `keep`",
              "paragraph": "Before any file moves, with the source tree the baseline's (`git diff --stat 56d93e9 -- . ':!docs'` prints nothing). About 40 seconds; it prints `exit 0`. The first line prints `56d93e9`, or a later commit that adds only documents.",
              "hash": "9286060088f7"
            }
          },
          {
            "text": "A script compares the API dumps, the published metadata, the classes, the sources and the tests with that state.",
            "ref": "plan.md#the-checks",
            "excerpt": {
              "ref": "plan.md#the-checks",
              "heading": "The checks",
              "paragraph": "Save the script below as `$S/proof.sh` and the two files of the resolution build as `$S/resolve/settings.gradle.kts` and `$S/resolve/build.gradle.kts`, all with LF line endings, after `mkdir -p \"$S/resolve/module-files\" \"$S/resolve/poms\"`. Then:",
              "hash": "06f4981e4e04"
            }
          },
          {
            "text": "What each coordinate gives a consumer is read twice, from Gradle's module files and from the POMs alone.",
            "ref": "plan.md#the-checks",
            "excerpt": {
              "ref": "plan.md#the-checks",
              "heading": "The checks",
              "paragraph": "Save the script below as `$S/proof.sh` and the two files of the resolution build as `$S/resolve/settings.gradle.kts` and `$S/resolve/build.gradle.kts`, all with LF line endings, after `mkdir -p \"$S/resolve/module-files\" \"$S/resolve/poms\"`. Then:",
              "hash": "06f4981e4e04"
            }
          },
          {
            "text": "What an upload would hold is read from dry runs, so nothing is uploaded.",
            "ref": "plan.md#the-proof",
            "excerpt": {
              "ref": "plan.md#the-proof",
              "heading": "The proof",
              "paragraph": "Run every command from the repository root, in one checkout on one machine, in Git Bash, with the JDK's `javap` on the path. · `S` is an empty directory outside the repository, set once and used by every script. · The publications are signed, so the signing properties have to be in `~/.gradle/gradle.properties`. Never print that file or any credential file. · Never run `publish`, `publishToMavenLocal`, `publishToMavenCentral`, `publishAndReleaseToMavenCentral` or any task with `MavenCentral` in its name without `--dry-run`, nor `updateKotlinAbi`. The script's `dry` function is the only place …",
              "hash": "1761565d0021"
            }
          },
          {
            "text": "The wiring of each of the three jar and page checks is broken once on purpose, to see the check fail.",
            "ref": "plan.md#the-checks",
            "excerpt": {
              "ref": "plan.md#the-checks",
              "heading": "The checks",
              "paragraph": "Save the script below as `$S/proof.sh` and the two files of the resolution build as `$S/resolve/settings.gradle.kts` and `$S/resolve/build.gradle.kts`, all with LF line endings, after `mkdir -p \"$S/resolve/module-files\" \"$S/resolve/poms\"`. Then:",
              "hash": "06f4981e4e04"
            }
          },
          {
            "text": "The comparison is a procedure and no committed test, because it needs the state before the change.",
            "ref": "plan.md#what-cannot-be-automated",
            "excerpt": {
              "ref": "plan.md#what-cannot-be-automated",
              "heading": "What cannot be automated",
              "paragraph": "The signed rehearsal, and with it `verifyComponentSet`, in CI. Publishing signs, and CI has no signing key, so both run on the maintainer's machine. The `Release` workflow's rehearsal signs nothing and compares nothing with the listing. The task only looks for a signature beside each file, and the publishing plugin, vanniktech 0.37.0, takes a key in memory (`signingInMemoryKey`), so a throwaway key made for the run may do. Nobody has tried it, and it is left to `release` (Sequencing & follow-ups). · The wiring of the three jar and page checks. It stands in the scripts of the root and the …",
              "hash": "871ceda2eb7d"
            }
          }
        ],
        "defense": "A test sees only the tree it runs in, so it cannot see what the split lost. The proof therefore keeps what the one module built before any file moves, and compares. It runs once, on one machine, and uploads nothing.",
        "steps": [
          {
            "id": "before-state",
            "what": "Build, test and publish the single module to the rehearsal repository, and keep the results outside the repository.",
            "files": [],
            "check": "406 JVM and 354 JS and 354 Wasm/JS tests, and four components",
            "link": "plan.md#before-the-split-build-keep"
          },
          {
            "id": "proof",
            "what": "Build the three modules, and compare their dumps, metadata, jars, sources and tests with that state; read uploads from dry runs and what a consumer resolves.",
            "files": [],
            "check": "Every one of the script's nine checks sees exactly what the plan lists",
            "link": "plan.md#the-checks"
          }
        ],
        "tests": [
          "No named test set: a procedure, whose script and expected results stand in the plan"
        ],
        "risks": [
          "Compiling a consumer against the split artifacts, with Gradle and with Maven, is left to the smoke matrix of `release` (#31)",
          "Nothing short of an upload shows that the Central Portal takes the five new artifact ids"
        ],
        "source": "plan.md The proof",
        "link": "plan.md#the-proof"
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "README and CHANGELOG",
      "system": "gradle-build",
      "where": "README.md, CHANGELOG.md",
      "gap": {
        "kind": "missing",
        "summary": "Both describe one module. The coordinates, the plain-Maven row and the build commands stop being true with the split, and no migration row covers a build that holds 2.2.0 beside a new artifact, or the Java module path.",
        "evidence": [
          "`README.md:19-47` — four artifacts, with `GeneralTools-jvm` for Maven",
          "`README.md:49-73` — the modules, as source sets of one artifact",
          "`README.md:317-347` — the 3.0.0 migration notes",
          "`CHANGELOG.md:7` — the section of unreleased work, with no entry for the split"
        ],
        "source": "plan.md, Documentation impact",
        "link": "plan.md#documentation-impact"
      },
      "options": [
        {
          "id": "with-the-change",
          "name": "The README's coordinates, modules, build commands and the migration rows the split changes, and two CHANGELOG entries under `[Unmerged: #7]`, in the same change",
          "verdict": "accepted",
          "why": "Each unit updates what it makes untrue. The Releasing section beyond that, and the final pass over the migration notes, are the release's.",
          "source": "../architecture.md §8.1",
          "link": "../architecture.md#81-this-repository"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Both were written after the proof and are part of the same change.",
            "state": "as-planned"
          },
          {
            "text": "The README's first table says which artifact each kind of build declares.",
            "state": "as-planned"
          },
          {
            "text": "It names Kotlin 2.2 or newer for the JVM and 2.5 or newer for the web.",
            "state": "as-planned"
          },
          {
            "text": "It describes the three modules and how to build and test them.",
            "state": "as-planned"
          },
          {
            "text": "The migration notes cover `GeneralTools-core` with Maven, two copies of the classes and the Java module path.",
            "state": "as-planned"
          },
          {
            "text": "The Releasing section says what the organization's workflows are given, and the steps from a computer run `verifyComponentSet` before the upload.",
            "state": "amended"
          },
          {
            "text": "The CHANGELOG's section of unreleased work is headed `[Unmerged: #7]`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The README's Releasing section changes only in what the organization's workflows are given and in the steps from a computer.",
            "why": "The branch took in `master`'s section on the organization's workflows, so it keeps that route and gains what three modules ask of it.",
            "when": "Document",
            "ref": "6b22a86",
            "link": "plan.md#non-goals"
          },
          {
            "what": "The README's release steps run `verifyComponentSet` before the upload.",
            "why": "The organization's workflows do not compare what they publish with the listing.",
            "when": "Document",
            "ref": "6b22a86",
            "link": "plan.md#readme"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README and the CHANGELOG are part of the same change, written after the proof.",
            "ref": "plan.md#stages",
            "excerpt": {
              "ref": "plan.md#stages",
              "heading": "Stages",
              "paragraph": "From the end of `moves` to the end of `modules` the main build is incomplete and builds nothing of the library; `build-logic` is checked on its own in between, with `./gradlew :build-logic:test`. `README.md` and `CHANGELOG.md` are written from Documentation impact after the proof, with the as-built record; they are part of the same change.",
              "hash": "959cb72befb7"
            }
          },
          {
            "text": "The README says which artifact each kind of build declares.",
            "ref": "plan.md#readme",
            "excerpt": {
              "ref": "plan.md#readme",
              "heading": "README",
              "paragraph": "The README changes with this work (R-135), since the artifacts, the modules and the way to build them change. It says:",
              "hash": "de071f30b5a4"
            }
          },
          {
            "text": "The README names the compilers that 3.0.0 asks of a consumer: Kotlin 2.2 on the JVM and 2.5 for the web.",
            "ref": "plan.md#readme",
            "excerpt": {
              "ref": "plan.md#readme",
              "heading": "README",
              "paragraph": "The README changes with this work (R-135), since the artifacts, the modules and the way to build them change. It says:",
              "hash": "de071f30b5a4"
            }
          },
          {
            "text": "The README describes the three modules and how to build and test them.",
            "ref": "plan.md#readme",
            "excerpt": {
              "ref": "plan.md#readme",
              "heading": "README",
              "paragraph": "The README changes with this work (R-135), since the artifacts, the modules and the way to build them change. It says:",
              "hash": "de071f30b5a4"
            }
          },
          {
            "text": "The migration notes cover `GeneralTools-core` with Maven, two copies of the classes and the Java module path.",
            "ref": "plan.md#readme",
            "excerpt": {
              "ref": "plan.md#readme",
              "heading": "README",
              "paragraph": "The README changes with this work (R-135), since the artifacts, the modules and the way to build them change. It says:",
              "hash": "de071f30b5a4"
            }
          },
          {
            "text": "The README's Releasing section changes only where this change makes it untrue.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's own setting and guard (`-Xjdk-release`, `verifyJavaFloor`; #23), the root POM for plain Maven (#17), the POM's repository address (#40), the annotation from `markers-core`, the Gradle wrapper, and the toolchain and its resolver: `build-framework`. `jvmToolchain(17)` and the resolver stay as they are. · What a plain Maven build that declares `GeneralTools-core` alone resolves until then: one jar without a class. Such a build has to declare `GeneralTools-core-jvm`. Nothing is released from the integration branch in that state. · Source changes: no KDoc, import, log line or test …",
              "hash": "418ebe87fd71"
            }
          },
          {
            "text": "The CHANGELOG's section of unreleased work is headed `[Unmerged: #7]`.",
            "ref": "plan.md#changelog",
            "excerpt": {
              "ref": "plan.md#changelog",
              "heading": "CHANGELOG",
              "paragraph": "The section of unreleased work is headed `[Unmerged: #7]`, the form the organization uses while work stands on a tracking issue's branch, so the heading changes and this change's entries join the others.",
              "hash": "594335dc2fa1"
            }
          }
        ],
        "defense": "The coordinates, the build commands and the plain-Maven advice stop being true the moment the split lands, so the two documents change with it. They describe `3.0.0` as it will be read when it is released.",
        "steps": [
          {
            "id": "documents",
            "what": "Rewrite the README's coordinates, modules, build and test commands and migration rows, and write the two CHANGELOG entries.",
            "files": [
              "README.md",
              "CHANGELOG.md"
            ],
            "check": "Read against the published listing and what `resolve` saw",
            "link": "plan.md#documentation-impact"
          }
        ],
        "tests": [
          "No named test set: documents"
        ],
        "risks": [
          "`master` has a newer README of its own, whose Releasing section is where both sides change"
        ],
        "source": "plan.md Documentation impact",
        "link": "plan.md#documentation-impact"
      }
    },
    {
      "id": "floor-guard-and-root-pom",
      "group": "Left for later",
      "name": "The Java floor's guard and the root POM for plain Maven",
      "system": "java-floor",
      "where": "build-logic/, the core module's publication",
      "gap": {
        "kind": "risk",
        "summary": "Nothing in `check` guards the Java floor, which is one setting with the toolchain (#23). A plain Maven build that declares `GeneralTools-core` alone gets one jar without a class (#17), as it does from `GeneralTools` today.",
        "evidence": [
          "`build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts:41` — `jvmToolchain(jvmFloor)`: the floor and the toolchain are one value",
          "`README.md:324` — the row for a Maven build that finds no class"
        ],
        "source": "plan.md, Non-goals",
        "link": "plan.md#non-goals"
      },
      "options": [
        {
          "id": "with-the-framework",
          "name": "Both with the build's move onto the build framework (#41)",
          "verdict": "accepted",
          "why": "The framework's plugins bring them one unit later, and nothing is released from the integration branch in between.",
          "source": "plan.md, Non-goals",
          "link": "plan.md#non-goals"
        },
        {
          "id": "on-own-conventions",
          "name": "Both on this repository's own conventions, in this change",
          "verdict": "declined",
          "why": "They would be written, tested and replaced before anything is released.",
          "wins": "If 3.0.0 were released before the build moved onto the framework.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Neither `-Xjdk-release` nor `verifyJavaFloor` is here; both stay with `build-framework` (#41).",
            "state": "as-planned"
          },
          {
            "text": "The root POM is not rewritten; it stays with `build-framework` (#41).",
            "state": "as-planned"
          },
          {
            "text": "A Maven build that wants the core alone declares `GeneralTools-core-jvm`.",
            "state": "as-planned"
          },
          {
            "text": "Nothing was released from the integration branch.",
            "state": "as-planned"
          },
          {
            "text": "`jvmToolchain(17)` and the toolchain resolver are as they were.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The Java floor's own setting and guard, `-Xjdk-release` and `verifyJavaFloor`, are left to `build-framework` (#41), because the build framework brings both.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's own setting and guard (`-Xjdk-release`, `verifyJavaFloor`; #23), the root POM for plain Maven (#17), the POM's repository address (#40), the annotation from `markers-core`, the Gradle wrapper, and the toolchain and its resolver: `build-framework`. `jvmToolchain(17)` and the resolver stay as they are. · What a plain Maven build that declares `GeneralTools-core` alone resolves until then: one jar without a class. Such a build has to declare `GeneralTools-core-jvm`. Nothing is released from the integration branch in that state. · Source changes: no KDoc, import, log line or test …",
              "hash": "418ebe87fd71"
            }
          },
          {
            "text": "The root POM for plain Maven is left to `build-framework` (#41), because the build framework brings it as well.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's own setting and guard (`-Xjdk-release`, `verifyJavaFloor`; #23), the root POM for plain Maven (#17), the POM's repository address (#40), the annotation from `markers-core`, the Gradle wrapper, and the toolchain and its resolver: `build-framework`. `jvmToolchain(17)` and the resolver stay as they are. · What a plain Maven build that declares `GeneralTools-core` alone resolves until then: one jar without a class. Such a build has to declare `GeneralTools-core-jvm`. Nothing is released from the integration branch in that state. · Source changes: no KDoc, import, log line or test …",
              "hash": "418ebe87fd71"
            }
          },
          {
            "text": "Until then, a Maven build that wants the core alone has to declare `GeneralTools-core-jvm`.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's own setting and guard (`-Xjdk-release`, `verifyJavaFloor`; #23), the root POM for plain Maven (#17), the POM's repository address (#40), the annotation from `markers-core`, the Gradle wrapper, and the toolchain and its resolver: `build-framework`. `jvmToolchain(17)` and the resolver stay as they are. · What a plain Maven build that declares `GeneralTools-core` alone resolves until then: one jar without a class. Such a build has to declare `GeneralTools-core-jvm`. Nothing is released from the integration branch in that state. · Source changes: no KDoc, import, log line or test …",
              "hash": "418ebe87fd71"
            }
          },
          {
            "text": "Nothing is released from the integration branch in that state, so no consumer meets it.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's own setting and guard (`-Xjdk-release`, `verifyJavaFloor`; #23), the root POM for plain Maven (#17), the POM's repository address (#40), the annotation from `markers-core`, the Gradle wrapper, and the toolchain and its resolver: `build-framework`. `jvmToolchain(17)` and the resolver stay as they are. · What a plain Maven build that declares `GeneralTools-core` alone resolves until then: one jar without a class. Such a build has to declare `GeneralTools-core-jvm`. Nothing is released from the integration branch in that state. · Source changes: no KDoc, import, log line or test …",
              "hash": "418ebe87fd71"
            }
          },
          {
            "text": "`jvmToolchain(17)` and the toolchain resolver stay as they are.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's own setting and guard (`-Xjdk-release`, `verifyJavaFloor`; #23), the root POM for plain Maven (#17), the POM's repository address (#40), the annotation from `markers-core`, the Gradle wrapper, and the toolchain and its resolver: `build-framework`. `jvmToolchain(17)` and the resolver stay as they are. · What a plain Maven build that declares `GeneralTools-core` alone resolves until then: one jar without a class. Such a build has to declare `GeneralTools-core-jvm`. Nothing is released from the integration branch in that state. · Source changes: no KDoc, import, log line or test …",
              "hash": "418ebe87fd71"
            }
          }
        ],
        "defense": "Both come ready-made with the build framework, one unit later. Building them here on this repository's own conventions would be work that the next unit deletes, and nothing is released from the branch in between.",
        "risks": [
          "Until #41 lands, nothing in `check` guards the Java floor",
          "Until #41 lands, a Maven build that declares `GeneralTools-core` alone gets one jar without a class"
        ],
        "source": "plan.md Non-goals",
        "link": "plan.md#non-goals"
      }
    },
    {
      "id": "logger-factory-guard",
      "group": "Left for later",
      "name": "A guard that keeps slf4j's `LoggerFactory` out",
      "system": "failure-and-logging-seam",
      "where": "the main classes of both JVM modules",
      "gap": {
        "kind": "risk",
        "summary": "No test keeps slf4j's `LoggerFactory` out of the main classes. The library logs through kotlin-logging alone since #20, and that change left the guard to be weighed when the files move.",
        "evidence": [
          "`20-jvm-logging/consequences.md` — the follow-up"
        ],
        "source": "../20-jvm-logging/consequences.md",
        "link": "../20-jvm-logging/consequences.md#follow-ups"
      },
      "options": [
        {
          "id": "with-the-review",
          "name": "Weighed in the review of the built units (#30), as a test that does not depend on the file layout",
          "verdict": "accepted",
          "why": "This change moves files and leaves every one of them as it was; the review reads the code at the paths it ships from.",
          "source": "plan.md, Sequencing & follow-ups",
          "link": "plan.md#sequencing--follow-ups"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "No such test was added; it is weighed at `built-units-review` (#30).",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "A test that keeps slf4j's `LoggerFactory` out of the main classes is left to `built-units-review` (#30), because this change edits none of the library's sources.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's own setting and guard (`-Xjdk-release`, `verifyJavaFloor`; #23), the root POM for plain Maven (#17), the POM's repository address (#40), the annotation from `markers-core`, the Gradle wrapper, and the toolchain and its resolver: `build-framework`. `jvmToolchain(17)` and the resolver stay as they are. · What a plain Maven build that declares `GeneralTools-core` alone resolves until then: one jar without a class. Such a build has to declare `GeneralTools-core-jvm`. Nothing is released from the integration branch in that state. · Source changes: no KDoc, import, log line or test …",
              "hash": "418ebe87fd71"
            }
          }
        ],
        "defense": "The change moves sources and edits none, so it cannot bring slf4j's `LoggerFactory` back. The guard belongs with the review that reads the files at the paths they are released from.",
        "risks": [
          "Until the review, nothing but reading keeps `LoggerFactory` out of the main classes"
        ],
        "source": "plan.md Non-goals",
        "link": "plan.md#non-goals"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "Six components take the place of the branch's four, and nothing is new for a consumer before `3.0.0` is published. `GeneralTools` becomes an umbrella without classes that brings the core and the desktop module to a JVM build, so a 2.x consumer keeps its line; common code and web builds declare `GeneralTools-core`. What the artifacts hold is the same, class for class. The maintainer gains one upload for all three modules and a written list of what they publish, which every upload is compared with first. The state boards of all nine systems name the old paths and are made again from the landed code.",
    "release": {
      "bump": "none",
      "rides": "3.0.0",
      "note": "No version moves: `3.0.0` stays unreleased on the integration branch, and the two CHANGELOG entries wait in its section of unreleased work."
    },
    "none": null,
    "downstream": [
      {
        "who": "The published artifacts",
        "kind": "artifact",
        "effect": "additive",
        "summary": "`GeneralTools`, `GeneralTools-core`, its `-jvm`, `-js` and `-wasm-js` artifacts and `GeneralTools-desktop`. The branch's former `GeneralTools-jvm`, `GeneralTools-js` and `GeneralTools-wasm-js` are gone; no release carried them. The two JVM jars together hold the classes of the former one.",
        "system": "module-layout-and-published-shape",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "2.x consumers on the JVM",
        "kind": "consumer",
        "effect": "none",
        "summary": "They keep `io.github.spartanlaboratories:GeneralTools`, in Gradle and in Maven, and get every class it had. MyGameTools builds against `2.2.0`, and MyGameClient gets that version through it, so neither changes for this unit.",
        "system": "module-layout-and-published-shape",
        "link": "consequences.md#what-a-consumer-sees"
      },
      {
        "who": "Common code and web builds",
        "kind": "consumer",
        "effect": "additive",
        "summary": "They declare `GeneralTools-core`, which brings no desktop code. The umbrella serves JVM builds only: a web build that declares it is refused, with an error that names it.",
        "system": "module-layout-and-published-shape",
        "link": "plan.md#what-a-consumer-resolves"
      },
      {
        "who": "Maven builds that hold `GeneralTools:2.2.0` beside a new artifact",
        "kind": "consumer",
        "effect": "behaviour",
        "summary": "Maven does not apply the constraint the modules publish, so such a build keeps the 2.2.0 jar and has two copies of every class. The README's migration notes say how it gets one. A Gradle build selects the umbrella and holds one copy.",
        "system": "module-layout-and-published-shape",
        "link": "plan.md#what-a-consumer-resolves"
      },
      {
        "who": "Consumers on the Java module path",
        "kind": "consumer",
        "effect": "behaviour",
        "summary": "The two JVM jars share a package, so a consumer there uses one of them and not both. The class path has no such limit.",
        "system": "module-layout-and-published-shape",
        "link": "consequences.md#known-gaps"
      },
      {
        "who": "The maintainer",
        "kind": "operator",
        "effect": "behaviour",
        "summary": "`./gradlew jvmTest` runs the core's JVM tests alone, and `./gradlew :GeneralTools-desktop:test` those of `UserActions`. `publishToMavenCentral`, asked of any module, compares what is published with `gradle/component-set.txt` first and then uploads all three; `publish`, and an upload with `--exclude-task` or `--no-rebuild`, are refused. The comparison signs, so it runs outside `check`, and CI does not make it. The `Release` workflow rehearses the three modules, unsigned.",
        "system": "publication-proof-and-release-set",
        "link": "consequences.md#what-the-maintainer-sees"
      },
      {
        "who": "The build's move onto the build framework (#41)",
        "kind": "system",
        "effect": "additive",
        "summary": "It comes next and replaces the module conventions. The three modules, the umbrella, the release set and the listing stay the library's own; it edits the listing for its compiler's standard library, the root POM and the markers. Until it lands nothing guards the Java floor, and a Maven build on `GeneralTools-core` alone gets no class.",
        "system": "build-logic",
        "link": "consequences.md#sibling-units"
      },
      {
        "who": "The review of the built units (#30)",
        "kind": "system",
        "effect": "additive",
        "summary": "It finds the library's files at the paths they are released from. Its audit takes in the 69 tests of `build-logic` and the two copies of `LogCapture`, and it weighs the guard that keeps slf4j's `LoggerFactory` out, the outdated labels of the library's test classes, and where the desktop module takes commons-io from.",
        "system": "test-suite",
        "link": "consequences.md#sibling-units"
      },
      {
        "who": "The release (#31)",
        "kind": "system",
        "effect": "behaviour",
        "summary": "It runs `verifyComponentSet` by hand before the publish. The organization now publishes through a workflow of its own, which has to be given the three modules and the six coordinates, and which the build's upload guard and comparison do not see; the release step the design describes is settled anew there. The pull request of this change is the first to start the `Release` workflow with three modules.",
        "system": "publication-proof-and-release-set",
        "link": "consequences.md#sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "2.x consumers on the JVM",
        "need": "none",
        "summary": "Their dependency line stays as it is.",
        "system": "module-layout-and-published-shape",
        "link": "consequences.md#what-a-consumer-sees"
      },
      {
        "who": "Common code and web builds",
        "need": "optional",
        "summary": "They declare `GeneralTools-core` to use the library; no release has served them before.",
        "system": "module-layout-and-published-shape",
        "link": "consequences.md#what-a-consumer-sees"
      },
      {
        "who": "Maven builds that hold `GeneralTools:2.2.0` beside a new artifact",
        "need": "required",
        "compat": "breaking",
        "summary": "They declare `GeneralTools:3.0.0`, or exclude `GeneralTools` from the library that brings 2.2.0, or they hold two copies of every class.",
        "system": "module-layout-and-published-shape",
        "link": "plan.md#risks--edge-cases"
      },
      {
        "who": "The maintainer",
        "need": "required",
        "summary": "A change to what is published is written in `gradle/component-set.txt`, a new module that publishes joins `RELEASE_SET`, and `dropMavenCentralDeployment` is asked of one module by its path. A release through the organization's workflow is preceded by `verifyComponentSet` on the same commit.",
        "system": "publication-proof-and-release-set",
        "link": "consequences.md#follow-ups"
      }
    ],
    "api": [
      {
        "surface": "The artifact names `GeneralTools-core` and `GeneralTools-desktop`",
        "change": "added",
        "tier": null,
        "summary": "The one new public surface. Once released, renaming an artifact or moving a class between the modules is a breaking change. No declaration of the library changes, and none changes its tier.",
        "system": "module-layout-and-published-shape",
        "link": "plan.md#openness-and-stability-tier"
      }
    ],
    "conversion": [
      {
        "what": "A JVM build keeps `GeneralTools` and moves it to `3.0.0`; common code and a web build declare `GeneralTools-core`.",
        "link": "plan.md#what-a-consumer-resolves"
      },
      {
        "what": "A Maven build that still gets `GeneralTools:2.2.0` through another library declares `GeneralTools:3.0.0` or excludes the old one.",
        "link": "plan.md#risks--edge-cases"
      }
    ],
    "changes": [
      {
        "what": "An upload compares what is published with the listing first, and one with `--exclude-task` or `--no-rebuild` is refused.",
        "why": "Quality Reviews 1 and 2 found ways to upload less, or something else, than the listing states.",
        "when": "Resolution",
        "ref": "plan.md#one-upload-of-the-whole-set",
        "entry": "downstream.5",
        "system": "publication-proof-and-release-set"
      },
      {
        "what": "`build-logic` hands the review of the built units 69 tests, not 52.",
        "why": "The fixes of three Quality Reviews added tests of the upload guard, of the comparison and of both library conventions.",
        "when": "Correction of Quality Review 3",
        "ref": "final-implementation.md#1-what-was-built",
        "entry": "downstream.7",
        "system": "test-suite"
      },
      {
        "what": "The `Release` workflow already names the three modules; the maintainer no longer has to change it when the branches meet.",
        "why": "The branch took `master` in, and the workflow was fitted to the split with it.",
        "when": "Document",
        "ref": "final-implementation.md#21-the-release-workflow-names-the-three-modules",
        "entry": "adaptation.3",
        "system": "publication-proof-and-release-set"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md"
  },
  "tests": {
    "updated": "2026-12-26T04:32:43Z",
    "added": [
      {
        "class": "DocumentedFoldersTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/DocumentedFoldersTest.kt",
        "tests": 3,
        "stage": "build-logic",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        },
        "rows": [
          "folded-jars",
          "component-listing"
        ]
      },
      {
        "class": "ArchivesTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/ArchivesTest.kt",
        "tests": 5,
        "stage": "build-logic",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        },
        "rows": [
          "folded-jars"
        ]
      },
      {
        "class": "ComponentSetTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/ComponentSetTest.kt",
        "tests": 13,
        "stage": "build-logic",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        },
        "rows": [
          "component-listing"
        ]
      },
      {
        "class": "ReleaseSetWiringTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/ReleaseSetWiringTest.kt",
        "tests": 8,
        "stage": "build-logic",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        },
        "rows": [
          "release-set",
          "component-listing"
        ]
      },
      {
        "class": "RequireWholeUploadTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/RequireWholeUploadTest.kt",
        "tests": 6,
        "rows": [
          "release-set"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "LibraryConventionsTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/LibraryConventionsTest.kt",
        "tests": 3,
        "rows": [
          "jvm-library-convention",
          "build-logic-tests"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      }
    ],
    "amended": [
      {
        "class": "CatalogTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/generaltools/build/CatalogTest.kt",
        "tests": 8,
        "stage": "build-logic",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        },
        "rows": [
          "jvm-library-convention"
        ]
      },
      {
        "class": "RehearsalWiringTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/RehearsalWiringTest.kt",
        "tests": 4,
        "stage": "build-logic",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        },
        "rows": [
          "build-logic-tests"
        ]
      }
    ],
    "relevant": [
      {
        "class": "com.spartanlabs.testing.component.generaltools.AsUrlTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.ColorTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 76,
        "result": {
          "state": "passed",
          "passed": 76,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.FailureTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.LoggerTimeTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.MiscTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.arithmetic.DimensionsArithmeticTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.arithmetic.PointArithmeticTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 17,
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxAccessorContractTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxContainsTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxFailureMessagesTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxIntersectionAgreementTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxPrimitiveReadsTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.CenteredBoxTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.CompoundAssignmentWithoutArithmeticImportTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.ImmutableRectangleTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointUnaryMinusTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointVectorOpsTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RayBoxIntersectionTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RayTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RectangleTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentBoxIntersectionTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentSegmentIntersectionTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDestructuringTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivAssignTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivideByTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesEqualityTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesHashCodeTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesSubclassTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.CapitalizeEveryWordLocaleTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.ColorHexEncodingTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "deterministic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.ColorTransformRangeTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.geometry.BoxAccessorTableTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.geometry.ComponentEqualityTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.geometry.BoxHandOutTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "e2e",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.geometry.TwoDoublesConsumerJourneyTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "e2e",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.AsUrlLoggingTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "integration",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.EvaluateListLoggingTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "integration",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.ReadLoggingTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "integration",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.ReadTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "integration",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.geometry.arithmetic.ArithmeticDivisionLoggingTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "integration",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.geometry.FailureSitesLoggingTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "integration",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.geometry.TwoDoublesDivisionLoggingTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "integration",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.geometry.TwoDoublesEqualsAllocationTest",
        "module": "GeneralTools-core (JVM)",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.ColorTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 76,
        "result": {
          "state": "passed",
          "passed": 76,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.FailureTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.MiscTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.arithmetic.DimensionsArithmeticTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.arithmetic.PointArithmeticTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 17,
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxAccessorContractTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxContainsTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxFailureMessagesTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxIntersectionAgreementTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxPrimitiveReadsTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.CenteredBoxTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.CompoundAssignmentWithoutArithmeticImportTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.ImmutableRectangleTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointUnaryMinusTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointVectorOpsTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RayBoxIntersectionTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RayTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RectangleTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentBoxIntersectionTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentSegmentIntersectionTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDestructuringTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivAssignTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivideByTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesEqualityTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesHashCodeTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesSubclassTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.ColorHexEncodingTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "deterministic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.ColorTransformRangeTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.geometry.BoxAccessorTableTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.geometry.ComponentEqualityTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.geometry.BoxHandOutTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "e2e",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.geometry.TwoDoublesConsumerJourneyTest",
        "module": "GeneralTools-core (JS)",
        "testSet": "e2e",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.ColorTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 76,
        "result": {
          "state": "passed",
          "passed": 76,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.FailureTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.MiscTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.arithmetic.DimensionsArithmeticTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.arithmetic.PointArithmeticTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 17,
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxAccessorContractTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxContainsTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxFailureMessagesTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxIntersectionAgreementTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxPrimitiveReadsTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.CenteredBoxTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.CompoundAssignmentWithoutArithmeticImportTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.ImmutableRectangleTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointUnaryMinusTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointVectorOpsTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RayBoxIntersectionTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RayTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RectangleTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentBoxIntersectionTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentSegmentIntersectionTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDestructuringTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivAssignTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivideByTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesEqualityTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesHashCodeTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesSubclassTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.ColorHexEncodingTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "deterministic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.ColorTransformRangeTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.geometry.BoxAccessorTableTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.geometry.ComponentEqualityTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.geometry.BoxHandOutTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "e2e",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.geometry.TwoDoublesConsumerJourneyTest",
        "module": "GeneralTools-core (Wasm/JS)",
        "testSet": "e2e",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.UserActionsLoggingTest",
        "module": "GeneralTools-desktop",
        "testSet": "integration",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        },
        "rows": [
          "desktop-tests",
          "three-modules"
        ]
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.UserActionsTest",
        "module": "GeneralTools-desktop",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        },
        "rows": [
          "desktop-tests",
          "three-modules"
        ]
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.build.BuildLogicTestTasksTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.build.ParseTestLevelsTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.build.SharedRehearsalCleanupTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.build.TestSetPackagesTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-26T03:59:07Z"
        }
      }
    ]
  },
  "roadmap": {
    "issue": 7,
    "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
    "asOf": "2026-12-26",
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
        "issue": 21,
        "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
        "state": "OPEN"
      },
      {
        "issue": 41,
        "title": "Move the build of 3.0.0 onto the build framework",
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
  "followUps": [
    {
      "issue": 30,
      "title": "Review the seven built units of 3.0.0 against the test sets, their plans and the documentation standard",
      "note": "Weighs a test that keeps slf4j's `LoggerFactory` out of the main classes of both JVM modules, brings the labels of the library's 49 test classes to the names of their test sets, and settles where the desktop module takes commons-io from."
    },
    {
      "issue": 31,
      "title": "Release GeneralTools 3.0.0",
      "note": "Settles the release step anew: the organization's publish workflow is given the three modules and the six coordinates, `verifyComponentSet` runs before it, and a run of that task in CI with a throwaway key is tried."
    },
    {
      "issue": 19,
      "title": "Generate API docs with Dokka: javadoc jar and GitHub Pages site",
      "note": "Gives the API reference the organization's branding, at the root and in each module, and can publish the root's aggregate as the site."
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The baseline's branch is `feat/issue-7-kotlin-multiplatform`, not `master`: 56d93e9 is the head of the integration branch that this unit is cut from and lands into. The commit and its date stand as they were.",
        "when": "2026-12-26"
      },
      {
        "what": "Why `verifyComponentSet` stands outside `check`, in the verdict of the component listing and in the option that was declined for it: CI has no signing key. The board said that signing needs the maintainer's key, but the task only looks for a signature beside each file, and a key made for the run may do.",
        "when": "2026-12-26"
      }
    ]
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
      "module-layout-and-published-shape": "../../../dashboards/module-layout-and-published-shape/index.html",
      "test-suite": "../../../dashboards/test-suite/index.html",
      "gradle-build": "../../../dashboards/gradle-build/index.html",
      "failure-and-logging-seam": "../../../dashboards/failure-and-logging-seam/index.html"
    }
  }
}
);
