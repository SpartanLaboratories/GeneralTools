/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "issue": 20,
  "slug": "20-jvm-logging",
  "folder": "docs/plans/7-kotlin-multiplatform/20-jvm-logging",
  "kind": "issue",
  "title": "kotlin-logging in the JVM sources",
  "issueTitle": "Log through kotlin-logging in the JVM sources as well (MiscJvm.kt, UserActions.kt)",
  "function": "The organization's logging rule, which is being written into the organization policy, is that all Kotlin code logs through kotlin-logging, in JVM code as well, with slf4j underneath on the JVM. A library then has one logging API in every source set, and code that later moves from a JVM source set into shared code needs no change. Two JVM files still obtain their logger from slf4j while the common code logs through kotlin-logging, so the library has two logging APIs (#20). Nothing pins their logger names, levels and texts, which the module split will move unchanged. This unit, the second of the remaining Kotlin Multiplatform units, replaces the slf4j loggers of `MiscJvm.kt` and `UserActions.kt` with kotlin-logging loggers of the same names, each call in the lazy form with the same level and the same rendered text; `Logger.time` keeps its slf4j receiver. New log-capture tests pin name, level and text for `asURL`, `read` and the `UserActions` functions that run headless, and the README's Logging section and the CHANGELOG follow. What it leaves provable: no main source file obtains a logger from slf4j, the JVM dump and the publication files are unchanged, and the capture tests pass against the logback backend.",
  "status": "built",
  "sized": "2026-12-04T05:22:43Z",
  "parent": {
    "issue": 7,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "fix/issue-20-kotlin-logging-jvm-sources",
  "baseline": {
    "ref": "feat/issue-7-kotlin-multiplatform",
    "sha": "b8d2758",
    "date": "2026-12-03"
  },
  "asBuilt": {
    "sha": "391938eb2c5ce0a01d69e886d5b3dc0cd0ab0da2",
    "merge": "391938eb2c5ce0a01d69e886d5b3dc0cd0ab0da2",
    "pr": 37,
    "date": "2026-12-05",
    "at": "2026-12-05T12:11:15Z",
    "footprint": {
      "computed": {
        "base": "b8d2758",
        "merge": "391938e",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 45,
        "add": 18683,
        "del": 2257,
        "byKind": {
          "code": {
            "files": 5,
            "add": 404,
            "del": 26
          },
          "documents": {
            "files": 7,
            "add": 1697,
            "del": 3
          },
          "boards": {
            "files": 33,
            "add": 16582,
            "del": 2228
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 38,
          "add": 18272,
          "del": 2229,
          "kinds": {
            "documents": 1691,
            "boards": 18810
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 17,
              "add": 18004,
              "del": 1960,
              "kinds": {
                "documents": 1691,
                "boards": 18273
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/7-kotlin-multiplatform/",
                  "files": 14,
                  "add": 17251,
                  "del": 1741,
                  "kinds": {
                    "documents": 1691,
                    "boards": 17301
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/",
                      "files": 7,
                      "add": 12035,
                      "del": 0,
                      "kinds": {
                        "documents": 1637,
                        "boards": 10398
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/",
                      "files": 3,
                      "add": 2091,
                      "del": 210,
                      "kinds": {
                        "boards": 2301
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 21,
              "add": 268,
              "del": 269,
              "kinds": {
                "boards": 537
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/test-suite/",
                  "files": 3,
                  "add": 53,
                  "del": 51,
                  "kinds": {
                    "boards": 104
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/misc-helpers/",
                  "files": 3,
                  "add": 45,
                  "del": 53,
                  "kinds": {
                    "boards": 98
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/desktop-edge/",
                  "files": 3,
                  "add": 47,
                  "del": 47,
                  "kinds": {
                    "boards": 94
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/failure-and-logging-seam/",
                  "files": 3,
                  "add": 43,
                  "del": 42,
                  "kinds": {
                    "boards": 85
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/gradle-build/",
                  "files": 1,
                  "add": 2,
                  "del": 2,
                  "kinds": {
                    "boards": 4
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/box-model/",
                  "files": 1,
                  "add": 1,
                  "del": 1,
                  "kinds": {
                    "boards": 2
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/color/",
                  "files": 1,
                  "add": 1,
                  "del": 1,
                  "kinds": {
                    "boards": 2
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/geometry-queries/",
                  "files": 1,
                  "add": 1,
                  "del": 1,
                  "kinds": {
                    "boards": 2
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/geometry-value-core/",
                  "files": 1,
                  "add": 1,
                  "del": 1,
                  "kinds": {
                    "boards": 2
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "src/",
          "files": 5,
          "add": 404,
          "del": 26,
          "kinds": {
            "code": 430
          },
          "system": null,
          "systems": 3,
          "children": [
            {
              "path": "src/jvmTest/",
              "files": 3,
              "add": 274,
              "del": 0,
              "kinds": {
                "code": 274
              },
              "system": "test-suite",
              "children": [
                {
                  "path": "src/jvmTest/kotlin/",
                  "files": 3,
                  "add": 274,
                  "del": 0,
                  "kinds": {
                    "code": 274
                  },
                  "system": "test-suite",
                  "children": [
                    {
                      "path": "src/jvmTest/kotlin/com/",
                      "files": 3,
                      "add": 274,
                      "del": 0,
                      "kinds": {
                        "code": 274
                      },
                      "system": "test-suite"
                    }
                  ]
                }
              ]
            },
            {
              "path": "src/jvmMain/",
              "files": 2,
              "add": 130,
              "del": 26,
              "kinds": {
                "code": 156
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "src/jvmMain/kotlin/",
                  "files": 2,
                  "add": 130,
                  "del": 26,
                  "kinds": {
                    "code": 156
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "src/jvmMain/kotlin/generaltools/",
                      "files": 2,
                      "add": 130,
                      "del": 26,
                      "kinds": {
                        "code": 156
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/dashboard.html",
          "add": 6985,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/plan.js",
          "add": 1708,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/plan.json",
          "add": 1705,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/dashboard.html",
          "add": 1024,
          "del": 510,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/plan.js",
          "add": 1024,
          "del": 510,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/plan.json",
          "add": 1024,
          "del": 510,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/dashboard.html",
          "add": 697,
          "del": 70,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/plan.js",
          "add": 697,
          "del": 70,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/plan.json",
          "add": 697,
          "del": 70,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/plan.md",
          "add": 765,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/superseded/plan-2026-12-04.md",
          "add": 596,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 251,
          "del": 73,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 251,
          "del": 73,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 251,
          "del": 73,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/final-implementation.md",
          "add": 166,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsLoggingTest.kt",
          "add": 163,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-suite"
        },
        {
          "path": "src/jvmMain/kotlin/generaltools/UserActions.kt",
          "add": 97,
          "del": 18,
          "bin": false,
          "kind": "code",
          "system": "desktop-edge"
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/consequences.md",
          "add": 110,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 49,
          "del": 45,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-suite/index.html",
          "add": 42,
          "del": 40,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/misc-helpers/index.html",
          "add": 33,
          "del": 37,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/desktop-edge/index.html",
          "add": 35,
          "del": 34,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/ReadLoggingTest.kt",
          "add": 60,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-suite"
        },
        {
          "path": "docs/dashboards/failure-and-logging-seam/index.html",
          "add": 29,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/impact.md",
          "add": 53,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/AsUrlLoggingTest.kt",
          "add": 51,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-suite"
        },
        {
          "path": "src/jvmMain/kotlin/generaltools/MiscJvm.kt",
          "add": 33,
          "del": 8,
          "bin": false,
          "kind": "code",
          "system": "misc-helpers"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 10,
          "del": 10,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 9,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/failure-and-logging-seam/workspace.dsl",
          "add": 8,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/desktop-edge/workspace.dsl",
          "add": 5,
          "del": 10,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/misc-helpers/state.json",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/misc-helpers/workspace.dsl",
          "add": 5,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-suite/workspace.dsl",
          "add": 5,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/failure-and-logging-seam/state.json",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/desktop-edge/state.json",
          "add": 7,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-suite/state.json",
          "add": 6,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "README.md",
          "add": 3,
          "del": 2,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 4,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/gradle-build/index.html",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/box-model/index.html",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/color/index.html",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/geometry-queries/index.html",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/geometry-value-core/index.html",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 0,
        "add": 0,
        "del": 0
      }
    }
  },
  "systems": [
    {
      "slug": "misc-helpers",
      "name": "Misc helpers",
      "slot": 7,
      "top": "Misc helpers",
      "status": "built",
      "board": "docs/dashboards/misc-helpers/index.html"
    },
    {
      "slug": "desktop-edge",
      "name": "Desktop edge",
      "slot": 8,
      "top": "Desktop edge",
      "status": "built",
      "board": "docs/dashboards/desktop-edge/index.html"
    },
    {
      "slug": "test-suite",
      "name": "Test suite",
      "slot": 9,
      "top": "Test suite",
      "status": "built",
      "board": "docs/dashboards/test-suite/index.html"
    },
    {
      "slug": "failure-and-logging-seam",
      "name": "Failure and logging seam",
      "slot": 2,
      "top": "Failure and logging seam",
      "status": "built",
      "board": "docs/dashboards/failure-and-logging-seam/index.html"
    },
    {
      "slug": "gradle-build",
      "name": "Gradle build",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": "docs/dashboards/gradle-build/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-05T12:11:15Z",
    "updated": "2026-12-05T12:11:15Z",
    "detail": "Landed in PR #37.",
    "steps": [
      "sizing",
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
    "current": [],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-04T06:12:08Z"
    },
    "stages": [
      {
        "id": "baseline",
        "name": "Baseline readings before the first edit: the logger reading of source and classes, and the publication files",
        "state": "done",
        "rows": [
          "misc-jvm-logger",
          "user-actions-logger"
        ],
        "started": "2026-12-04T05:54:13Z",
        "finished": "2026-12-04T05:55:04Z",
        "report": "Baseline taken on the unchanged sources. The source reading lists four LoggerFactory lines (MiscJvm.kt:15 and :18, UserActions.kt:4 and :17) and the JVM main classes hold two that reference org/slf4j/LoggerFactory (MiscKt__MiscJvmKt.class, UserActionsKt.class), the red reading the change must clear. The eight generated publication files are kept outside the repository for the later comparison; the JVM jar is 63398 bytes and the JVM sources jar 34365."
      },
      {
        "id": "capture-tests",
        "name": "Add the three log-capture test classes and run them on the unchanged sources",
        "state": "done",
        "rows": [
          "log-capture-tests"
        ],
        "started": "2026-12-04T05:55:04Z",
        "finished": "2026-12-04T05:55:43Z",
        "report": "The three log-capture classes are added to the integration tests, beside LogCapture and EvaluateListLoggingTest, and run on the unchanged sources: seven of seven pass (AsUrlLoggingTest 2, ReadLoggingTest 2, UserActionsLoggingTest 3), none skipped. They pin the logger name, level and text that the change must keep."
      },
      {
        "id": "edit",
        "name": "Move the two JVM files onto kotlin-logging, then the README and the CHANGELOG",
        "state": "done",
        "rows": [
          "misc-jvm-logger",
          "user-actions-logger",
          "readme-logging",
          "changelog"
        ],
        "started": "2026-12-04T05:55:43Z",
        "finished": "2026-12-04T05:56:31Z",
        "report": "MiscJvm.kt and UserActions.kt now hold private kotlin-logging loggers under their 2.x names, and their thirteen log calls are lambda calls of the same level rendering the same text; Logger.time keeps its slf4j receiver and import. The README's Logging section says every logger is a kotlin-logging logger, and CHANGELOG.md has the entry under [Unreleased], Changed. The diff is 10 lines in MiscJvm.kt, 24 in UserActions.kt, 5 in README.md and 4 in CHANGELOG.md."
      },
      {
        "id": "after",
        "name": "After readings: the capture tests again, the logger reading, the publication comparison, the API check and the build",
        "state": "done",
        "rows": [
          "log-capture-tests",
          "misc-jvm-logger",
          "user-actions-logger",
          "logger-time"
        ],
        "started": "2026-12-04T05:56:31Z",
        "finished": "2026-12-04T05:57:13Z",
        "report": "The three capture classes pass again, seven of seven. The logger reading is clear: no LoggerFactory line in the main sources and no JVM main class referencing org/slf4j/LoggerFactory. The publication comparison shows exactly three hunks, all in jvm/module.json: the JVM jar 63398 to 64441 bytes in both its variants and the JVM sources jar 34365 to 34383, with their digests; every POM and the other publications are identical. checkKotlinAbi passed with api/ and kotlin-js-store/ unchanged, and jvmTest ran 399 tests in 49 classes, none failing, erroring or skipped."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-05T12:11:15Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-04T05:22:43Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-04T05:22:43Z",
          "ended": "2026-12-04T05:52:39Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-04T05:22:43Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-04T05:22:43Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-04T05:52:39Z",
          "ended": "2026-12-04T05:54:13Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-04T05:52:39Z"
          },
          "detail": "The plan moves the two JVM files onto kotlin-logging loggers of the same names with every call in the lazy form, pins seven log events at the logback backend, and proves the move by a source and bytecode reading that is red today.",
          "branch": "fix/issue-20-kotlin-logging-jvm-sources"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-04T05:54:13Z",
          "ended": "2026-12-04T05:58:37Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-04T05:57:13Z",
            "note": "after reported done; Quality Review next"
          },
          "detail": "The three capture classes pass again, seven of seven. The logger reading is clear: no LoggerFactory line in the main sources and no JVM main class referencing org/slf4j/LoggerFactory. The publication comparison shows exactly three hunks, all in jvm/module.json: the JVM jar 63398 to 64441 bytes in both its variants and the JVM sources jar 34365 to 34383, with their digests; every POM and the other publications are identical. checkKotlinAbi passed with api/ and kotlin-js-store/ unchanged, and jvmTest ran 399 tests in 49 classes, none failing, erroring or skipped.",
          "stages": [
            {
              "id": "baseline",
              "name": "Baseline readings before the first edit: the logger reading of source and classes, and the publication files",
              "state": "done",
              "rows": [
                "misc-jvm-logger",
                "user-actions-logger"
              ],
              "started": "2026-12-04T05:54:13Z",
              "finished": "2026-12-04T05:55:04Z",
              "report": "Baseline taken on the unchanged sources. The source reading lists four LoggerFactory lines (MiscJvm.kt:15 and :18, UserActions.kt:4 and :17) and the JVM main classes hold two that reference org/slf4j/LoggerFactory (MiscKt__MiscJvmKt.class, UserActionsKt.class), the red reading the change must clear. The eight generated publication files are kept outside the repository for the later comparison; the JVM jar is 63398 bytes and the JVM sources jar 34365."
            },
            {
              "id": "capture-tests",
              "name": "Add the three log-capture test classes and run them on the unchanged sources",
              "state": "done",
              "rows": [
                "log-capture-tests"
              ],
              "started": "2026-12-04T05:55:04Z",
              "finished": "2026-12-04T05:55:43Z",
              "report": "The three log-capture classes are added to the integration tests, beside LogCapture and EvaluateListLoggingTest, and run on the unchanged sources: seven of seven pass (AsUrlLoggingTest 2, ReadLoggingTest 2, UserActionsLoggingTest 3), none skipped. They pin the logger name, level and text that the change must keep."
            },
            {
              "id": "edit",
              "name": "Move the two JVM files onto kotlin-logging, then the README and the CHANGELOG",
              "state": "done",
              "rows": [
                "misc-jvm-logger",
                "user-actions-logger",
                "readme-logging",
                "changelog"
              ],
              "started": "2026-12-04T05:55:43Z",
              "finished": "2026-12-04T05:56:31Z",
              "report": "MiscJvm.kt and UserActions.kt now hold private kotlin-logging loggers under their 2.x names, and their thirteen log calls are lambda calls of the same level rendering the same text; Logger.time keeps its slf4j receiver and import. The README's Logging section says every logger is a kotlin-logging logger, and CHANGELOG.md has the entry under [Unreleased], Changed. The diff is 10 lines in MiscJvm.kt, 24 in UserActions.kt, 5 in README.md and 4 in CHANGELOG.md."
            },
            {
              "id": "after",
              "name": "After readings: the capture tests again, the logger reading, the publication comparison, the API check and the build",
              "state": "done",
              "rows": [
                "log-capture-tests",
                "misc-jvm-logger",
                "user-actions-logger",
                "logger-time"
              ],
              "started": "2026-12-04T05:56:31Z",
              "finished": "2026-12-04T05:57:13Z",
              "report": "The three capture classes pass again, seven of seven. The logger reading is clear: no LoggerFactory line in the main sources and no JVM main class referencing org/slf4j/LoggerFactory. The publication comparison shows exactly three hunks, all in jvm/module.json: the JVM jar 63398 to 64441 bytes in both its variants and the JVM sources jar 34365 to 34383, with their digests; every POM and the other publications are identical. checkKotlinAbi passed with api/ and kotlin-js-store/ unchanged, and jvmTest ran 399 tests in 49 classes, none failing, erroring or skipped."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-04T05:58:37Z",
          "ended": "2026-12-04T06:12:08Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-04T05:58:37Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-04",
              "at": "2026-12-04T06:12:08Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "7-kotlin-multiplatform/20-jvm-logging/ca070e8d/tests/index.html",
              "note": "The code matches the plan and every test passes (ten test classes run), but two test findings stand. The four rewritten log calls of the display-bound `UserActions` functions have no capture test, although three of those functions can be called safely; and the three pinned functions of `UserActions.kt` are tested on their success path only, so a log call moved behind its operation would go unnoticed. Both touch the capture tests and the `UserActions` logger."
            }
          ]
        },
        {
          "since": "2026-12-04T18:39:10Z",
          "ended": "2026-12-04T18:52:55Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-04T18:39:10Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-04",
              "at": "2026-12-04T18:52:55Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "7-kotlin-multiplatform/20-jvm-logging/949b5d33/tests/index.html",
              "note": "Both earlier test findings are closed: the capture tests pin level, logger name, text and placement of the desktop file's calls with or without a display, act on nothing and leave no file behind; the seven tests added at remediation ran in a Quality Review for the first time, and none of the 406 JVM tests fails, two screenshot tests skipped for want of a display."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-04T06:12:08Z",
          "ended": "2026-12-04T18:39:10Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-04T18:39:10Z",
            "note": "2 of 2 sub-steps done"
          },
          "detail": "The desktop file's capture class holds ten tests that pin nine of its ten logging functions, each on a failure that follows its log line; the fourteen capture tests pass on the unchanged and the changed sources, with a display and without, and the JVM tests read 406 with none failing.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Amend the plan: capture tests for the four display-bound functions and failure-path tests for the three pinned ones",
                "state": "done",
                "started": "2026-12-04T06:12:35Z",
                "finished": "2026-12-04T18:35:37Z",
                "report": "The plan now pins seven of the ten logging functions of the desktop file, each on a failure that follows its log line and on a machine with or without a display, in ten tests of one class; only the three unused private helpers stay unpinned."
              },
              {
                "name": "Add the capture tests and update the as-built record",
                "state": "done",
                "started": "2026-12-04T18:35:37Z",
                "finished": "2026-12-04T18:39:10Z",
                "report": "The desktop file's capture class holds ten tests that pin nine of its ten logging functions, each on a failure that follows its log line; the fourteen capture tests pass on the unchanged and the changed sources, with a display and without, and the JVM tests read 406 with none failing."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-04",
              "at": "2026-12-04T06:12:08Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "7-kotlin-multiplatform/20-jvm-logging/ca070e8d/tests/index.html",
              "note": "The code matches the plan and every test passes (ten test classes run), but two test findings stand. The four rewritten log calls of the display-bound `UserActions` functions have no capture test, although three of those functions can be called safely; and the three pinned functions of `UserActions.kt` are tested on their success path only, so a log call moved behind its operation would go unnoticed. Both touch the capture tests and the `UserActions` logger."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-04T18:52:55Z",
          "ended": "2026-12-04T19:50:11Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-04T19:49:38Z",
            "note": "5 of 6 tasks done"
          },
          "detail": "Document: 5 of 6 tasks done; Document commit current.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-04T18:55:15Z",
                "finished": "2026-12-04T19:03:57Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-04T19:03:57Z",
                "finished": "2026-12-04T19:14:57Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan with the build",
                "state": "done",
                "started": "2026-12-04T19:14:57Z",
                "finished": "2026-12-04T19:31:35Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-04T19:31:35Z",
                "finished": "2026-12-04T19:32:33Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-04T19:32:33Z",
                "finished": "2026-12-04T19:49:01Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "current",
                "started": "2026-12-04T19:49:01Z"
              }
            ]
          },
          "held": true
        },
        {
          "since": "2026-12-05T12:04:51Z",
          "ended": "2026-12-05T12:10:36Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-05T12:06:56Z",
            "note": "6 of 6 tasks done"
          },
          "detail": "Document: 6 of 6 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-04T18:55:15Z",
                "finished": "2026-12-04T19:03:57Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-04T19:03:57Z",
                "finished": "2026-12-04T19:14:57Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan with the build",
                "state": "done",
                "started": "2026-12-04T19:14:57Z",
                "finished": "2026-12-04T19:31:35Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-04T19:31:35Z",
                "finished": "2026-12-04T19:32:33Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-04T19:32:33Z",
                "finished": "2026-12-04T19:49:01Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-04T19:49:01Z",
                "finished": "2026-12-05T12:06:56Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-05T12:10:36Z",
          "ended": "2026-12-05T12:11:07Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-05T12:10:36Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-05T12:11:07Z",
          "ended": "2026-12-05T12:11:15Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-05T12:11:07Z",
            "note": "merging PR #37"
          },
          "detail": "Merge: merging it in PR #37."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-04",
        "at": "2026-12-04T06:12:08Z",
        "findings": {
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "7-kotlin-multiplatform/20-jvm-logging/ca070e8d/tests/index.html",
        "note": "The code matches the plan and every test passes (ten test classes run), but two test findings stand. The four rewritten log calls of the display-bound `UserActions` functions have no capture test, although three of those functions can be called safely; and the three pinned functions of `UserActions.kt` are tested on their success path only, so a log call moved behind its operation would go unnoticed. Both touch the capture tests and the `UserActions` logger."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-04",
        "at": "2026-12-04T18:52:55Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "7-kotlin-multiplatform/20-jvm-logging/949b5d33/tests/index.html",
        "note": "Both earlier test findings are closed: the capture tests pin level, logger name, text and placement of the desktop file's calls with or without a display, act on nothing and leave no file behind; the seven tests added at remediation ran in a Quality Review for the first time, and none of the 406 JVM tests fails, two screenshot tests skipped for want of a display."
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
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-04T18:55:15Z",
          "finished": "2026-12-04T19:03:57Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-04T19:03:57Z",
          "finished": "2026-12-04T19:14:57Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan with the build",
          "state": "done",
          "started": "2026-12-04T19:14:57Z",
          "finished": "2026-12-04T19:31:35Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-04T19:31:35Z",
          "finished": "2026-12-04T19:32:33Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-04T19:32:33Z",
          "finished": "2026-12-04T19:49:01Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-04T19:49:01Z",
          "finished": "2026-12-05T12:06:56Z"
        }
      ]
    },
    "waits": [
      {
        "step": "document",
        "since": "2026-12-04T19:50:11Z",
        "ended": "2026-12-05T12:04:51Z",
        "by": "halted"
      }
    ]
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-11-22",
      "ref": "../research/README.md#logging",
      "note": "The parent's verified research: kotlin-logging for the common code and the JVM sources alike, `MiscJvm.kt` and `UserActions.kt` included, with the loggers' explicit names kept so existing logback rules still match."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-11-22",
      "ref": "../architecture.md#112-remaining-units-and-landing-order",
      "note": "The parent's architecture: this unit second in the landing order, after the version move and before the module split, its scope and what it leaves provable."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-04",
      "ref": "plan.md",
      "note": "Two JVM files move onto kotlin-logging loggers of the same names, their thirteen calls in the lazy form, and three capture test classes pin seven events at the logback backend; the README and a CHANGELOG entry follow. Proved by a source and bytecode reading that is red today, unchanged API dumps and a publication comparison in which only the JVM jar's and sources jar's size and digests differ; no version moves."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-05",
      "ref": "PR #37",
      "note": "merged as 391938e"
    }
  ],
  "trail": [
    {
      "date": "2026-12-04",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-04",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Branch `fix/issue-20-kotlin-logging-jvm-sources` cut; implementation starts at baseline"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "baseline done; capture-tests current: Add the three log-capture test classes and run them on the unchanged sources"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "capture-tests done; edit current: Move the two JVM files onto kotlin-logging, then the README and the CHANGELOG"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "edit done; after current: After readings: the capture tests again, the logger reading, the publication comparison, the API check and the build"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Implementation done (4 stages); Quality Review next"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Quality Review 1: changes requested, 2 findings (1 minor, 1 other; 2 test)"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Resolution: Amend the plan: capture tests for the four display-bound functions and failure-path tests for the three pinned ones current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Resolution: 1 sub-step done; Add the capture tests and update the as-built record current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Resolution: 2 sub-steps done; every sub-step done"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: Reconcile the plan with the build current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (The maintainer's decision on the systems the repository work board gives #32 and #22, which the Document commit carries.)"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Resumed at the Document step"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Merge: merging it in PR #37",
      "ref": "PR #37"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Landed in PR #37, merge 391938e",
      "ref": "PR #37"
    }
  ],
  "rows": [
    {
      "id": "misc-jvm-logger",
      "group": "Code",
      "name": "The logger of `MiscJvm.kt`",
      "system": "misc-helpers",
      "where": "src/jvmMain/kotlin/generaltools/MiscJvm.kt",
      "gap": {
        "kind": "debt",
        "summary": "`MiscJvm.kt` obtains its logger from slf4j, a second logging API beside the common code's kotlin-logging. Its three calls in `asURL` and `read` are slf4j calls with `{}` placeholders, so a function that later moves into common code would need its logging rewritten.",
        "evidence": [
          "`src/jvmMain/kotlin/generaltools/MiscJvm.kt:18` — `LoggerFactory.getLogger(\"com.spartanlabs.generaltools.Misc\")`",
          "`src/jvmMain/kotlin/generaltools/MiscJvm.kt:25`, `:33`, `:35` — three `log.debug` calls with `{}` placeholders, in `asURL` and `read`",
          "`architecture.md` §8.2 — the JVM half of `Misc`, `MiscJvm.kt`, still holds an slf4j logger for `asURL` and `read`: in scope for this unit"
        ],
        "source": "../architecture.md §3.1",
        "link": "../architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "same-name-lazy",
          "name": "A kotlin-logging logger of the same name, each call in the lazy form with the same level and rendered text",
          "verdict": "accepted",
          "why": "One logging API in every source set. The 2.x logger name `com.spartanlabs.generaltools.Misc` stays, so consumers' logback rules keep matching, and kotlin-logging runs on the same slf4j logger, so a consumer's backend sees no difference.",
          "source": "../architecture.md S3, S8",
          "link": "../architecture.md#s3-failure-and-logging-seam",
          "summary": "The kotlin-logging import replaces `LoggerFactory`'s, the logger is declared with `KotlinLogging.logger` under the same name, and each `{}` becomes the template of its argument in a lambda call of the same level, in the same place."
        },
        {
          "id": "slf4j-direct",
          "name": "slf4j called directly in the JVM-only files",
          "verdict": "declined",
          "why": "Two logging APIs in one library, and a function that later moves from a JVM source set into common code would need its logging rewritten.",
          "wins": "If the JVM files could never move and kotlin-logging were not already a dependency of both modules.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`MiscJvm.kt` holds a kotlin-logging logger named `com.spartanlabs.generaltools.Misc`, the name it logged under in 2.x, in place of the slf4j logger",
            "ref": "plan.md#the-source-files",
            "excerpt": {
              "ref": "plan.md#the-source-files",
              "heading": "The source files",
              "paragraph": "Both files change in the same way. Only the logger's declaration, the import that serves it and the call lines change; every other line, `Logger.time` and its `import org.slf4j.Logger` included, stays.",
              "hash": "03de97ae1bad"
            }
          },
          {
            "text": "The three calls of `asURL` and `read` become lambda calls at DEBUG that render the text they rendered before",
            "ref": "plan.md#the-source-files",
            "excerpt": {
              "ref": "plan.md#the-source-files",
              "heading": "The source files",
              "paragraph": "Both files change in the same way. Only the logger's declaration, the import that serves it and the call lines change; every other line, `Logger.time` and its `import org.slf4j.Logger` included, stays.",
              "hash": "03de97ae1bad"
            }
          }
        ],
        "defense": "One file of the JVM source set: its logger's declaration, one import and three call lines. The logger keeps its 2.x name and every call its level, place and rendered text, so a consumer's backend receives the same events; no signature, return type or failure path changes, and the logger is private, so neither API dump moves.",
        "steps": [
          {
            "id": "1",
            "what": "Take the baseline readings before the first edit: the `LoggerFactory` reading of the main sources and classes, and the generated publication files, kept outside the repository.",
            "files": [],
            "check": "Check A prints four source lines and two class files",
            "link": "plan.md#order-of-work"
          },
          {
            "id": "3",
            "what": "In `MiscJvm.kt`, import `KotlinLogging` in place of `LoggerFactory`, declare the logger with `KotlinLogging.logger`, and turn the three calls of `asURL` and `read` into lambda calls at DEBUG.",
            "files": [
              "src/jvmMain/kotlin/generaltools/MiscJvm.kt"
            ],
            "check": "`git diff --stat` shows `MiscJvm.kt` at 10 lines changed, 5 added and 5 removed",
            "link": "plan.md#the-source-files"
          },
          {
            "id": "4",
            "what": "Take the after readings: the capture tests, the `LoggerFactory` reading, the publication comparison, the API check and the JVM tests.",
            "files": [],
            "check": "Check A prints nothing; check B shows exactly three hunks, all in `jvm/module.json`; `checkKotlinAbi` passes with neither dump rewritten; `jvmTest` runs 399 tests, none failing",
            "link": "plan.md#the-proof"
          }
        ],
        "tests": [
          "integration — `AsUrlLoggingTest` and `ReadLoggingTest`, new: four tests pinning the `Misc` logger's name, level and text at the logback backend, green before and after the change",
          "The whole `jvmTest`: 399 tests, the 392 of the baseline and the seven new ones",
          "Check A of the proof, red today: no main source file or class obtains a logger from slf4j"
        ],
        "risks": [
          "For these sites `getMessage()` holds the rendered text and `getArgumentArray()` is `null`: an appender that reads the template or the arguments sees the difference, while the standard patterns, the caller information and a JSON `message` field do not",
          "A program that uses only `asURL` or `read` now prints kotlin-logging's startup line once, on first use"
        ],
        "source": "plan.md Requirements, Root cause, The source files, Risks",
        "link": "plan.md#the-source-files"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`MiscJvm.kt` got a private kotlin-logging logger, `KotlinLogging.logger(\"com.spartanlabs.generaltools.Misc\")`, its type inferred, in place of the slf4j logger; `import org.slf4j.LoggerFactory` went and `import org.slf4j.Logger` stayed for `Logger.time`, and after the change the logger reading found no `LoggerFactory` line in the main sources and no JVM main class referencing it",
            "state": "as-planned",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "Seven files changed or were added, each as `plan.md` gives it except where section 2 says otherwise.",
              "hash": "1ceebdb4ca85"
            }
          },
          {
            "text": "The three calls of `asURL` and `read` became `log.debug { ... }` lambda calls with the plan's texts, each in its place before the operation that can fail, and the KDoc of both functions now says what each logs, at which level and on which logger; `AsUrlLoggingTest` and `ReadLoggingTest` passed before the edit and after it",
            "state": "amended",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "Seven files changed or were added, each as `plan.md` gives it except where section 2 says otherwise.",
              "hash": "1ceebdb4ca85"
            }
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `asURL` and `read` was written out: `@param`, `@return` and `@throws` tags and one line saying what each logs, at which level, on which logger and before which operation; the plan changed only the logger, its import and the call lines",
            "why": "A public function carries @param, @return and @throws tags and states its behavioural contract, and these functions also log, so their documentation now says which logger, level and place each writes to, which is what a consumer's backend rules key on; two descriptions that promised behaviour the code does not have were corrected with the rest",
            "when": "Document step, Reconcile documentation",
            "link": "../architecture.md#112-remaining-units-and-landing-order"
          }
        ]
      }
    },
    {
      "id": "user-actions-logger",
      "group": "Code",
      "name": "The logger of `UserActions.kt`",
      "system": "desktop-edge",
      "where": "src/jvmMain/kotlin/generaltools/UserActions.kt",
      "gap": {
        "kind": "debt",
        "summary": "`UserActions.kt` obtains its logger from slf4j, the other file outside the library's kotlin-logging. Its ten calls, at DEBUG, INFO and TRACE, are slf4j calls with `{}` placeholders.",
        "evidence": [
          "`src/jvmMain/kotlin/generaltools/UserActions.kt:17` — `LoggerFactory.getLogger(\"com.spartanlabs.generaltools.UserActions\")`",
          "`src/jvmMain/kotlin/generaltools/UserActions.kt:23`, `:32`, `:46`, `:54`, `:63`, `:71`, `:78`, `:89`, `:122`, `:143` — ten calls: six at DEBUG, one at INFO, three at TRACE",
          "`architecture.md` §8.2 — `UserActions.kt:17` in scope for this unit: one logging API in every source set, so code that later moves into common code needs no change"
        ],
        "source": "../architecture.md §3.1",
        "link": "../architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "same-name-lazy",
          "name": "A kotlin-logging logger of the same name, each call in the lazy form with the same level and rendered text",
          "verdict": "accepted",
          "why": "One logging API in every source set. The 2.x logger name `com.spartanlabs.generaltools.UserActions` stays, so consumers' logback rules keep matching, and the file then moves to the desktop module unchanged.",
          "source": "../architecture.md S3, S9",
          "link": "../architecture.md#s9-desktop-edge",
          "summary": "The kotlin-logging import replaces `LoggerFactory`'s, the logger is declared with `KotlinLogging.logger` under the same name, and each of the ten calls becomes a lambda call of the same level, in the same place."
        },
        {
          "id": "slf4j-direct",
          "name": "slf4j called directly in the JVM-only files",
          "verdict": "declined",
          "why": "Two logging APIs in one library, and a function that later moves from a JVM source set into common code would need its logging rewritten.",
          "wins": "If the JVM files could never move and kotlin-logging were not already a dependency of both modules.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`UserActions.kt` holds a kotlin-logging logger named `com.spartanlabs.generaltools.UserActions`, the name it logged under in 2.x, in place of the slf4j logger",
            "ref": "plan.md#the-source-files",
            "excerpt": {
              "ref": "plan.md#the-source-files",
              "heading": "The source files",
              "paragraph": "Both files change in the same way. Only the logger's declaration, the import that serves it and the call lines change; every other line, `Logger.time` and its `import org.slf4j.Logger` included, stays.",
              "hash": "03de97ae1bad"
            }
          },
          {
            "text": "Its ten calls, six at DEBUG, one at INFO and three at TRACE, become lambda calls of the same level that render the text they rendered before",
            "ref": "plan.md#the-source-files",
            "excerpt": {
              "ref": "plan.md#the-source-files",
              "heading": "The source files",
              "paragraph": "Both files change in the same way. Only the logger's declaration, the import that serves it and the call lines change; every other line, `Logger.time` and its `import org.slf4j.Logger` included, stays.",
              "hash": "03de97ae1bad"
            }
          }
        ],
        "defense": "One file of the JVM source set: its logger's declaration, one import and ten call lines. The logger keeps its 2.x name and every call its level, place and rendered text; the private helpers without a caller are converted with the rest and kept, and the file stays where it is, so the module split moves it unchanged.",
        "steps": [
          {
            "id": "1",
            "what": "Take the baseline readings before the first edit: the `LoggerFactory` reading of the main sources and classes, and the generated publication files.",
            "files": [],
            "check": "Check A prints four source lines and two class files",
            "link": "plan.md#order-of-work"
          },
          {
            "id": "3",
            "what": "In `UserActions.kt`, import `KotlinLogging` in place of `LoggerFactory`, declare the logger with `KotlinLogging.logger`, and turn the ten calls into lambda calls of the same level.",
            "files": [
              "src/jvmMain/kotlin/generaltools/UserActions.kt"
            ],
            "check": "`git diff --stat` shows `UserActions.kt` at 24 lines changed, 12 added and 12 removed",
            "link": "plan.md#the-source-files"
          },
          {
            "id": "4",
            "what": "Take the after readings: the capture tests, the `LoggerFactory` reading, the publication comparison, the API check and the JVM tests.",
            "files": [],
            "check": "Check A prints nothing; check B shows exactly three hunks, all in `jvm/module.json`; `jvmTest` runs 399 tests, none failing",
            "link": "plan.md#the-proof"
          }
        ],
        "tests": [
          "integration — `UserActionsLoggingTest`, new: three tests pinning the `UserActions` logger's name, level and text for `cropImage`, `to` and `saveTo`, which run without a display",
          "No committed test for the four display-bound functions and the three unused helpers: a one-off headless reading showed their events identical before and after",
          "Check A of the proof, red today"
        ],
        "risks": [
          "Seven of the file's ten sites have no committed pin, so a later edit to one of them is not caught by a test",
          "For these sites `getMessage()` holds the rendered text and `getArgumentArray()` is `null`, as for any kotlin-logging call",
          "A program that uses only `UserActions` now prints kotlin-logging's startup line once, on first use",
          "CI runs without a display; the new tests ran with the JVM forced headless and passed, as `UserActionsTest`'s headless tests already do on CI"
        ],
        "source": "plan.md The source files, What no committed test pins, Risks",
        "link": "plan.md#the-source-files"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`UserActions.kt` got a private kotlin-logging logger, `KotlinLogging.logger(\"com.spartanlabs.generaltools.UserActions\")`, in place of the slf4j logger, with the same import change; besides its KDoc and one line comment in `screenshotBrowser`, no other line changed, and the file kept its CRLF line endings",
            "state": "amended",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "Seven files changed or were added, each as `plan.md` gives it except where section 2 says otherwise.",
              "hash": "1ceebdb4ca85"
            }
          },
          {
            "text": "The ten calls became lambda calls of the same level, six at DEBUG, one at INFO and three at TRACE, with the plan's texts; `UserActionsLoggingTest` passed its ten tests before the edit and after it, with a display and headless, pinning seven of the file's ten logging functions, all but the three unused private helpers",
            "state": "as-planned",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "Seven files changed or were added, each as `plan.md` gives it except where section 2 says otherwise.",
              "hash": "1ceebdb4ca85"
            }
          }
        ],
        "changes": [
          {
            "what": "The KDoc of the seven public functions that log was written out, with `@param`, `@return` and `@throws` tags and one line saying what each logs, at which level and on which logger; `screenshotBrowser`'s description now says it waits a fixed 1.6 s and captures a fixed area, `to`'s that it writes `$fileName.png`, and the note on the private `typeText` that only lowercase ASCII letters give the intended key; the plan changed only the logger, its import and the call lines",
            "why": "A public function carries @param, @return and @throws tags and states its behavioural contract, and these functions also log, so their documentation now says which logger, level and place each writes to, which is what a consumer's backend rules key on; two descriptions that promised behaviour the code does not have were corrected with the rest",
            "when": "Document step, Reconcile documentation",
            "link": "../architecture.md#112-remaining-units-and-landing-order"
          }
        ]
      }
    },
    {
      "id": "log-capture-tests",
      "group": "Tests",
      "name": "Log-capture tests of the JVM helpers",
      "system": "test-suite",
      "where": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/",
      "gap": {
        "kind": "missing",
        "summary": "No test pins the logger names, levels and texts of `asURL`, `read` or `UserActions`. The log-capture tests that exist cover common code only, so neither this change nor the module split that moves the files could show that a consumer's backend still sees the same events.",
        "evidence": [
          "`AsUrlTest`, `ReadTest` and `UserActionsTest` (`src/jvmTest`) — they assert results only; none captures a log event",
          "`EvaluateListLoggingTest`, `FailureSitesLoggingTest`, `TwoDoublesDivisionLoggingTest` and `ArithmeticDivisionLoggingTest`, with `LogCapture` — the log-capture tests, all of common code"
        ],
        "source": "../architecture.md S10",
        "link": "../architecture.md#s10-test-suite"
      },
      "options": [
        {
          "id": "capture-at-backend",
          "name": "Log-capture tests in `jvmTest` that read the events at the logback backend, for `asURL`, `read` and the `UserActions` functions that run headless",
          "verdict": "accepted",
          "why": "They read events at the logback backend, where a consumer's rules apply, so they pin logger names, levels and messages whatever API produced them, and they fix what the module split must not change.",
          "source": "../architecture.md S10, §8.2",
          "link": "../architecture.md#82-adoption-verdicts",
          "summary": "`AsUrlLoggingTest`, `ReadLoggingTest` and `UserActionsLoggingTest`, seven tests on the existing `LogCapture` and `logback-test.xml`, green on the unchanged sources and after the change."
        },
        {
          "id": "event-shape-test",
          "name": "A test that asserts the shape kotlin-logging gives an event: the rendered text in `getMessage()` and no arguments",
          "verdict": "declined",
          "why": "It would fail today, but it pins which API produced the event, which neither the requirement nor any consumer relies on.",
          "source": "plan.md What fails at the baseline",
          "link": "plan.md#what-fails-at-the-baseline"
        },
        {
          "id": "source-scan-test",
          "name": "A test that scans source or class files for slf4j's `LoggerFactory`",
          "verdict": "declined",
          "why": "It would pin a property of the code base to a file layout that the module split changes; the same reading is check A of the proof instead.",
          "source": "plan.md What fails at the baseline",
          "link": "plan.md#what-fails-at-the-baseline"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`asURL` and `read` each get an integration-set test class that reads the events at the logback backend and pins logger name, level and text",
            "ref": "plan.md#the-capture-tests",
            "excerpt": {
              "ref": "plan.md#the-capture-tests",
              "heading": "The capture tests",
              "paragraph": "Three classes in the integration set, one class per file, in `src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/` beside `LogCapture.kt` and `EvaluateListLoggingTest.kt`, whose pattern they follow: `LogCapture.attach(<logger name>).use { }` around the call, then assertions on each event's `level`, `loggerName` and `formattedMessage`, read at the logback backend where a consumer's rules apply. They reuse `LogCapture` and `logback-test.xml` unchanged. Each class opens with the KDoc the existing capture tests carry: *Level 3 (Integration) coverage for the logging of ... through …",
              "hash": "bcac15d630ee"
            }
          },
          {
            "text": "One integration-set test class pins the same for the three `UserActions` functions that run without a display: `cropImage`, `to` and `saveTo`",
            "ref": "plan.md#the-capture-tests",
            "excerpt": {
              "ref": "plan.md#the-capture-tests",
              "heading": "The capture tests",
              "paragraph": "Three classes in the integration set, one class per file, in `src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/` beside `LogCapture.kt` and `EvaluateListLoggingTest.kt`, whose pattern they follow: `LogCapture.attach(<logger name>).use { }` around the call, then assertions on each event's `level`, `loggerName` and `formattedMessage`, read at the logback backend where a consumer's rules apply. They reuse `LogCapture` and `logback-test.xml` unchanged. Each class opens with the KDoc the existing capture tests carry: *Level 3 (Integration) coverage for the logging of ... through …",
              "hash": "bcac15d630ee"
            }
          },
          {
            "text": "The four display-bound `UserActions` functions and the three unused private helpers get no committed capture test",
            "ref": "plan.md#what-no-committed-test-pins",
            "excerpt": {
              "ref": "plan.md#what-no-committed-test-pins",
              "heading": "What no committed test pins",
              "paragraph": "Three of the thirteen sites are in no committed capture test: `click` (`:89`), `typeText` (`:122`) and `typeRandomKeys` (`:143`), the private helpers with no caller. A test could reach them only by reflection on their private names, and `click` builds a `Robot` after its log line and then moves the mouse, so it cannot be run on a machine with a display.",
              "hash": "e387e4477933"
            }
          }
        ],
        "defense": "Tests only: three integration-set classes, seven tests, beside the existing capture tests and on the same `LogCapture` and `logback-test.xml`. They read what a consumer's backend rules read, so they pass before the change and after it and guard what the module split must not change; what is red today is the source and bytecode reading of the proof.",
        "steps": [
          {
            "id": "2",
            "what": "Add `AsUrlLoggingTest`, `ReadLoggingTest` and `UserActionsLoggingTest` and run them on the unchanged sources.",
            "files": [
              "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/AsUrlLoggingTest.kt",
              "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/ReadLoggingTest.kt",
              "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsLoggingTest.kt"
            ],
            "check": "All seven pass on the unchanged sources; a red one is a wrong test, corrected before the sources are touched",
            "link": "plan.md#order-of-work"
          },
          {
            "id": "4",
            "what": "Run the capture tests again after the edit, then the whole `jvmTest` with the API check.",
            "files": [],
            "check": "Seven of seven pass; `jvmTest` runs 399 tests with none failing or erroring",
            "link": "plan.md#the-proof"
          }
        ],
        "tests": [
          "integration — `AsUrlLoggingTest` (2), `ReadLoggingTest` (2) and `UserActionsLoggingTest` (3), new",
          "`EvaluateListLoggingTest`, `LoggerTimeTest` and the geometry capture tests, unchanged"
        ],
        "risks": [
          "The DEBUG events reach the capture because `logback-test.xml` sets `com.spartanlabs` to TRACE; a change there shows as a red test",
          "The module split moves `UserActionsLoggingTest` to the desktop module, which needs its own `LogCapture` and the same setting in its own `logback-test.xml`"
        ],
        "source": "plan.md Regression test, Risks",
        "link": "plan.md#the-capture-tests"
      },
      "asBuilt": {
        "state": "deviated",
        "summary": null,
        "statements": [
          {
            "text": "`AsUrlLoggingTest` and `ReadLoggingTest` were added to the integration tests, two tests each, one on a success and one on an input that fails after the log line, reading the logger name, level and formatted message of each event at the logback backend through the unchanged `LogCapture` and `logback-test.xml`; both group their imports under region comments",
            "state": "amended",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "Seven files changed or were added, each as `plan.md` gives it except where section 2 says otherwise.",
              "hash": "1ceebdb4ca85"
            }
          },
          {
            "text": "`UserActionsLoggingTest` was added with ten tests, its imports grouped the same way: `cropImage`, `to` and `saveTo` each on a success and on an input that fails after its log line, `openInBrowser`, `screenshotBrowser` and `screenshotArea` on an input that fails after it, and `screenshotFull` with a display or without one; the fourteen capture tests passed on the unchanged sources and after the change, with a display and headless, and `jvmTest` ran 406 tests in 49 classes, none failing, again after the KDoc and the import grouping",
            "state": "amended",
            "ref": "final-implementation.md#3-measurements",
            "excerpt": {
              "ref": "final-implementation.md#3-measurements",
              "heading": "3. Measurements",
              "paragraph": "Each reading was taken in the main checkout, in sequence, on the baseline sources (`b8d2758`) and then on the changed ones, except the one section 2 names, on Windows 11 with Gradle 9.0.0 launched on JDK 23.0.2 and the 17 toolchain compiling and running the tests. The machine has a display; the headless runs force `java.awt.headless=true` on the test JVM with the init script of check D, kept outside the repository. The checks are those of The proof.",
              "hash": "779c34a95674"
            }
          },
          {
            "text": "The four display-bound `UserActions` functions got capture tests as well, none of which opens a browser, moves the mouse, presses a key or clicks; only the log calls of the three unused private helpers have no committed capture test",
            "state": "deviated",
            "ref": "final-implementation.md#4-acceptance",
            "excerpt": {
              "ref": "final-implementation.md#4-acceptance",
              "heading": "4. Acceptance",
              "paragraph": "Each requirement is that of `plan.md`.",
              "hash": "58005bb128f9"
            }
          }
        ],
        "changes": [
          {
            "what": "`UserActionsLoggingTest` holds ten tests instead of three: it also pins `openInBrowser`, `screenshotBrowser`, `screenshotArea` and `screenshotFull`, and runs each pinned call that takes an input on one that fails after its log line, so seven of the ten logging functions of the file are pinned, all but the three unused private helpers",
            "why": "Quality Review 1 found the rewritten calls of the display-bound functions without a capture test, though three of them can be called safely, and the pinned functions tested on their success path only, so a log call moved behind its operation would go unnoticed; the plan was amended to pin both",
            "when": "Quality Review 1, remediation",
            "link": "plan.md#the-capture-tests"
          },
          {
            "what": "The run of the capture tests on the unchanged sources, with a display and headless, was made in an export of `b8d2758` outside the repository, with the three test files added and nothing else changed; every other reading was taken in the checkout",
            "why": "The checkout's sources already held the change; the export's JVM main classes still referenced slf4j's `LoggerFactory`, so it compiled the unchanged sources",
            "when": "Quality Review 1, remediation",
            "link": "plan.md#the-proof"
          },
          {
            "what": "The three capture test classes group their imports under region comments, in the order the Commenting page sets out; the imports themselves are the plan's",
            "why": "The import convention applies to the files added now; regrouping the two existing sources is left to a change of its own (#22), so they keep their imports as they were",
            "when": "Document step, Reconcile documentation",
            "link": "plan.md#not-in-this-fix"
          }
        ]
      }
    },
    {
      "id": "readme-logging",
      "group": "Documents",
      "name": "The README's Logging section",
      "system": "failure-and-logging-seam",
      "where": "README.md",
      "gap": {
        "kind": "debt",
        "summary": "The README's Logging section says the JVM-only helpers log through slf4j directly. That becomes untrue once their loggers move.",
        "evidence": [
          "`README.md:277-278` — \"The JVM-only helpers (`read`, `asURL`, `Logger.time`, `UserActions`) log through slf4j directly.\""
        ],
        "source": "../architecture.md §8.1",
        "link": "../architecture.md#81-this-repository"
      },
      "options": [
        {
          "id": "same-change",
          "name": "Update the Logging section in the same change",
          "verdict": "accepted",
          "why": "Each unit updates what it makes untrue in the README in the same change; for this unit, that every source set logs through kotlin-logging, and the two JVM logger names.",
          "source": "../architecture.md §8.1",
          "link": "../architecture.md#81-this-repository"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The Logging section says that every logger is a kotlin-logging logger, those of the JVM-only helpers included",
            "ref": "plan.md#readme",
            "excerpt": {
              "ref": "plan.md#readme",
              "heading": "README",
              "paragraph": "`README.md:277-278`, two lines in the Logging section's first bullet, become three:",
              "hash": "8713ff0e3831"
            }
          },
          {
            "text": "The Logging section says that `Logger.time` logs to the slf4j `Logger` it is called on",
            "ref": "plan.md#readme",
            "excerpt": {
              "ref": "plan.md#readme",
              "heading": "README",
              "paragraph": "`README.md:277-278`, two lines in the Logging section's first bullet, become three:",
              "hash": "8713ff0e3831"
            }
          }
        ],
        "defense": "Documentation only: the two lines that end the Logging section's first bullet become three, and every other statement of the section stays true.",
        "steps": [
          {
            "id": "3",
            "what": "Replace `README.md:277-278` with the three lines the plan gives.",
            "files": [
              "README.md"
            ],
            "check": "`git diff --stat` shows `README.md` at 5 lines changed, 3 added and 2 removed",
            "link": "plan.md#readme"
          }
        ],
        "tests": [
          "none: documentation"
        ],
        "risks": [],
        "source": "plan.md README",
        "link": "plan.md#readme"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The Logging section says that every logger is a kotlin-logging logger, those of the JVM-only helpers `read`, `asURL` and `UserActions` included",
            "state": "as-planned"
          },
          {
            "text": "The Logging section says that `Logger.time` logs to the slf4j `Logger` it is called on",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The CHANGELOG entry",
      "system": "gradle-build",
      "where": "CHANGELOG.md",
      "gap": {
        "kind": "missing",
        "summary": "`CHANGELOG.md`'s `[Unreleased]` section has no entry for this change. It holds only the entry for the move to kotlin-logging 8.0.7.",
        "evidence": [
          "`CHANGELOG.md:7-12` — `[Unreleased]`, with one entry under `Changed` (Issue #26)"
        ],
        "source": "../architecture.md §8.1",
        "link": "../architecture.md#81-this-repository"
      },
      "options": [
        {
          "id": "unreleased-entry",
          "name": "Add this unit's entry under `[Unreleased]`",
          "verdict": "accepted",
          "why": "Each landing adds its own entry there, and the release turns the section into `[3.0.0]`. The entry names the change in a line and links the README's migration notes rather than repeating them.",
          "source": "../architecture.md §8.1",
          "link": "../architecture.md#81-this-repository"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One entry under `[Unreleased]`, `Changed`, records the change in a line and links the README's migration notes",
            "ref": "plan.md#changelog",
            "excerpt": {
              "ref": "plan.md#changelog",
              "heading": "Changelog",
              "paragraph": "`CHANGELOG.md` has one entry under `[Unreleased]`, `Changed`. A second bullet follows it, in the same layout:",
              "hash": "1d52940f9310"
            }
          }
        ],
        "defense": "Documentation only: a second bullet under `[Unreleased]`, `Changed`, in the layout of the first, since the change alters how existing functions log; it links the README's migration notes instead of repeating them.",
        "steps": [
          {
            "id": "3",
            "what": "Add this change's entry under `[Unreleased]`, `Changed`, after the existing one.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "`git diff --stat` shows `CHANGELOG.md` at 4 lines added",
            "link": "plan.md#changelog"
          }
        ],
        "tests": [
          "none: documentation"
        ],
        "risks": [
          "The entry records this landing for a reader of `[Unreleased]`; the review of the built units adds their logging entries, and the release turns the section into `[3.0.0]`, where the entry can fold into the logging wording"
        ],
        "source": "plan.md Changelog, Risks",
        "link": "plan.md#changelog"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "One entry under `[Unreleased]`, `Changed`, records the change and links the README's migration notes",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "logger-time",
      "group": "Left for later",
      "name": "`Logger.time` on slf4j's `Logger`",
      "system": "misc-helpers",
      "where": "src/jvmMain/kotlin/generaltools/MiscJvm.kt:39",
      "gap": {
        "kind": "risk",
        "summary": "`Logger.time` takes slf4j's `Logger` as its receiver, so slf4j stays in the public JVM API after this change. It is the one slf4j use left in the main sources once the two loggers move.",
        "evidence": [
          "`src/jvmMain/kotlin/generaltools/MiscJvm.kt:39` — `public fun Logger.time(actionName:String,action:()->Unit): Unit`, on `org.slf4j.Logger`",
          "`build.gradle.kts:82` — `api(\"org.slf4j:slf4j-api:2.0.16\")`, which `Logger.time` needs in its signature"
        ],
        "source": "../architecture.md §8.2",
        "link": "../architecture.md#82-adoption-verdicts"
      },
      "options": [
        {
          "id": "keep-slf4j-receiver",
          "name": "Keep `Logger.time` on slf4j's `Logger`",
          "verdict": "accepted",
          "why": "Its slf4j receiver is the public JVM contract, the caller's own logger; the JVM dump stays unchanged, `Logger.time`'s descriptor included.",
          "source": "../architecture.md §8.2, S8",
          "link": "../architecture.md#s8-misc-helpers"
        },
        {
          "id": "klogger-twin",
          "name": "A twin of `Logger.time` on kotlin-logging's logger",
          "verdict": "declined",
          "why": "It would put an internal dependency, kotlin-logging, in the public API.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "`Logger.time` keeps its slf4j `Logger` receiver, the caller's own logger and the public JVM contract, which a kotlin-logging twin would replace with an internal dependency",
            "ref": "plan.md#not-in-this-fix",
            "excerpt": {
              "ref": "plan.md#not-in-this-fix",
              "heading": "Not in this fix",
              "paragraph": "`Logger.time`. It keeps its slf4j receiver, the caller's own logger and the public JVM contract; a twin on kotlin-logging's logger would put an internal dependency in the public API (S8, section 8.2). `slf4j-api` stays `api`. · The build. No dependency, version or publication setting changes; the version literal is `version-catalog`'s (#24). · Where the files live. `module-split` (#21) moves `UserActions.kt` to the desktop module unchanged. This change is made while the files stand where they are, so that the move is not blurred by a rewrite. · The unused private helpers of `UserActions.kt`. …",
              "hash": "9792fd73e487"
            }
          }
        ],
        "defense": "Left as it is: `Logger.time` takes the caller's own slf4j logger, a public JVM contract, so `slf4j-api` stays an `api` dependency and the JVM dump keeps `Logger.time`'s descriptor.",
        "steps": [],
        "tests": [
          "component — `LoggerTimeTest`, unchanged",
          "`checkKotlinAbi` passes with the JVM dump unchanged"
        ],
        "risks": [
          "After the change `Logger.time` is the one use of slf4j left in the main sources"
        ],
        "source": "plan.md Not in this fix, Requirements",
        "link": "plan.md#not-in-this-fix"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`Logger.time`'s declaration and its `import org.slf4j.Logger` were left unchanged and no build line changed, and `checkKotlinAbi` passed with both API dumps as committed; only its KDoc changed, which now states its parameters and its contract: it runs the action once on the calling thread and logs `\"<actionName> took <n>ms\"` at INFO on the receiver",
            "state": "amended",
            "ref": "final-implementation.md#4-acceptance",
            "excerpt": {
              "ref": "final-implementation.md#4-acceptance",
              "heading": "4. Acceptance",
              "paragraph": "Each requirement is that of `plan.md`.",
              "hash": "58005bb128f9"
            }
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `Logger.time` now states its parameters and its contract, running the action once on the calling thread and logging its duration at INFO on the receiver; the plan left `Logger.time` untouched",
            "why": "A public function carries @param, @return and @throws tags and states its behavioural contract, and these functions also log, so their documentation now says which logger, level and place each writes to, which is what a consumer's backend rules key on; two descriptions that promised behaviour the code does not have were corrected with the rest",
            "when": "Document step, Reconcile documentation",
            "link": "../architecture.md#112-remaining-units-and-landing-order"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "No public declaration changes: both loggers are private, and both API dumps stay as committed. A consumer's logging backend receives the same events from `asURL`, `read` and `UserActions`, with the same logger names, levels, rendered texts and caller frames; only the event's unformatted message and its argument array change shape. A program that uses only these functions now prints kotlin-logging's startup line once.",
    "release": {
      "bump": "none",
      "version": null,
      "note": "No version moves: the integration branch carries the unreleased `3.0.0`, which is released once, at the release landing."
    },
    "none": null,
    "downstream": [
      {
        "who": "A consumer's logging backend",
        "kind": "consumer",
        "effect": "behaviour",
        "summary": "The thirteen sites reach it with the same logger name, level, formatted message and caller frame, and no throwable. `getMessage()` now holds the rendered text and `getArgumentArray()` is `null`, so an appender or encoder that reads the template or the arguments sees the difference; the standard patterns and a JSON `message` field do not.",
        "system": null,
        "link": "plan.md#root-cause"
      },
      {
        "who": "A program that uses only `asURL`, `read` or `UserActions`",
        "kind": "consumer",
        "effect": "behaviour",
        "summary": "It now prints kotlin-logging's one startup line on first use, as any program that uses the rest of the library already does.",
        "system": null,
        "link": "plan.md#risks"
      },
      {
        "who": "The published JVM artifact",
        "kind": "artifact",
        "effect": "none",
        "summary": "Dependency lists, variants and attributes are unchanged; only the size and digests of the JVM jar and its sources jar differ, which hold the two changed classes and sources.",
        "system": "gradle-build",
        "link": "plan.md#the-proof"
      },
      {
        "who": "The sibling units `built-units-review` (#30) and `convention-plugins` (#25)",
        "kind": "system",
        "effect": "additive",
        "summary": "The KDoc this unit added to the nine public functions that log and to `Logger.time` is where #30's audit of the two files starts, and what #25's Dokka run with `failOnWarning` reads.",
        "system": null,
        "link": "consequences.md#sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "A program that does not want the startup line",
        "need": "optional",
        "summary": "The README's migration notes give the switch that turns it off.",
        "system": null,
        "link": "plan.md#changelog"
      },
      {
        "who": "The module split (#21)",
        "need": "required",
        "summary": "The desktop module takes `UserActionsLoggingTest` with its own `LogCapture`, and its `logback-test.xml` sets `com.spartanlabs` to TRACE as this one does.",
        "system": "test-suite",
        "link": "plan.md#risks"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#what-a-consumer-sees",
    "changes": [
      {
        "what": "New KDoc on the nine public functions that log and on `Logger.time`, which `built-units-review` (#30) audits from and `convention-plugins` (#25) runs Dokka over",
        "why": "The KDoc of the two sources was written out with the change, a deviation from the plan, which changed only the loggers, their imports and the call lines",
        "when": "Document step, Reconcile documentation",
        "entry": "downstream.3"
      }
    ],
    "dump": {
      "computed": {
        "base": "b8d2758",
        "merge": "391938e",
        "from": "git"
      },
      "dumps": [
        {
          "path": "api/GeneralTools.api",
          "module": "GeneralTools",
          "changed": false,
          "before": {
            "lines": 337,
            "classes": 25,
            "members": 262
          },
          "after": {
            "lines": 337,
            "classes": 25,
            "members": 262
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        }
      ]
    }
  },
  "tests": {
    "updated": "2026-12-04T18:52:55Z",
    "added": [
      {
        "class": "AsUrlLoggingTest",
        "module": "GeneralTools",
        "testSet": "integration",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/AsUrlLoggingTest.kt",
        "tests": 2,
        "rows": [
          "log-capture-tests",
          "misc-jvm-logger"
        ],
        "stage": "capture-tests",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z"
        }
      },
      {
        "class": "ReadLoggingTest",
        "module": "GeneralTools",
        "testSet": "integration",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/ReadLoggingTest.kt",
        "tests": 2,
        "rows": [
          "log-capture-tests",
          "misc-jvm-logger"
        ],
        "stage": "capture-tests",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z"
        }
      },
      {
        "class": "UserActionsLoggingTest",
        "module": "GeneralTools",
        "testSet": "integration",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsLoggingTest.kt",
        "tests": 10,
        "rows": [
          "log-capture-tests",
          "user-actions-logger"
        ],
        "stage": "capture-tests",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z",
          "note": "Its seven tests added at remediation ran in a Quality Review for the first time here; Quality Review 1 ran the class at its first three."
        }
      }
    ],
    "amended": [],
    "relevant": [
      {
        "class": "AsUrlTest",
        "module": "GeneralTools",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z"
        }
      },
      {
        "class": "ReadTest",
        "module": "GeneralTools",
        "testSet": "integration",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z"
        }
      },
      {
        "class": "UserActionsTest",
        "module": "GeneralTools",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 2,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z",
          "note": "Its two screenshot tests skipped: the run had no display."
        }
      },
      {
        "class": "EvaluateListLoggingTest",
        "module": "GeneralTools",
        "testSet": "integration",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z"
        }
      },
      {
        "class": "FailureSitesLoggingTest",
        "module": "GeneralTools",
        "testSet": "integration",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z"
        }
      },
      {
        "class": "TwoDoublesDivisionLoggingTest",
        "module": "GeneralTools",
        "testSet": "integration",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z"
        }
      },
      {
        "class": "ArithmeticDivisionLoggingTest",
        "module": "GeneralTools",
        "testSet": "integration",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-04T18:52:55Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "GeneralTools": {
          "component": 339,
          "integration": 32,
          "deterministic": 12,
          "e2e": 7,
          "nonfunctional": 2
        }
      }
    }
  },
  "roadmap": {
    "issue": 7,
    "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
    "asOf": "2026-12-04",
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
        "state": "OPEN"
      },
      {
        "issue": 24,
        "title": "Keep dependency and plugin versions in a version catalog",
        "state": "OPEN"
      },
      {
        "issue": 25,
        "title": "Keep the shared build configuration in convention plugins",
        "state": "OPEN"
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
  "notes": {
    "corrections": [
      {
        "what": "The baseline's branch was recorded as `master`, the repository's default branch, when the board was laid; the run is cut from the integration branch `feat/issue-7-kotlin-multiplatform` at `b8d2758`, as the plan's Baseline line says. The baseline now names that branch; its commit is unchanged.",
        "when": "2026-12-04"
      },
      {
        "what": "An implementation stage's report of 2026-12-04 18:35:37 UTC is reworded in the report that closed Amend the plan: capture tests for the four display-bound functions and failure-path tests for the three pinned ones and #7's mirror of it: The desktop file has ten logging functions, three of them the unused private helpers, so seven are pinned, not nine. The passage now reads \"The plan now pins seven of the ten logging functions of the desktop file, each on a failure that follows its log line and on a machine with or without a display, in ten tests of one class; only the three unused private helpers stay unpinned.\"",
        "when": "2026-12-04",
        "reword": {
          "event": "implementation-stage",
          "at": "2026-12-04T18:35:37Z",
          "from": "sha256:cda6f3cd488d",
          "to": "sha256:f6c09c7eedeb"
        }
      },
      {
        "what": "The deviation of the capture tests recorded that nine of the ten logging functions of the desktop file are pinned; the file has ten logging functions, three of them the unused private helpers, so seven are pinned, as the as-built record states. The As built entry now says seven.",
        "when": "2026-12-04"
      }
    ]
  },
  "issueBoards": {
    "26": "../26-kotlin-logging-version/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "misc-helpers": "../../../dashboards/misc-helpers/index.html",
      "desktop-edge": "../../../dashboards/desktop-edge/index.html",
      "test-suite": "../../../dashboards/test-suite/index.html",
      "failure-and-logging-seam": "../../../dashboards/failure-and-logging-seam/index.html",
      "gradle-build": "../../../dashboards/gradle-build/index.html"
    }
  }
}
);
