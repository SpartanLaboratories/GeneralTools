/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "generated": "2026-12-26T06:19:39Z",
  "asOf": "2026-12-26",
  "tree": {
    "ref": "feat/issue-7-kotlin-multiplatform",
    "sha": "6b22a86"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
  },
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
      "slug": "misc-helpers",
      "name": "Misc helpers",
      "slot": 7,
      "top": "Misc helpers",
      "status": "built",
      "board": "docs/dashboards/misc-helpers/index.html"
    },
    {
      "slug": "version-catalog",
      "name": "Version catalog",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": null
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
      "slug": "module-layout-and-published-shape",
      "name": "Module layout and published shape",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": "docs/dashboards/module-layout-and-published-shape/index.html"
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
      "slug": "publication-proof-and-release-set",
      "name": "Publication proof and release set",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": null
    },
    {
      "slug": "java-floor",
      "name": "Java floor",
      "slot": 1,
      "top": "Gradle build",
      "status": "planned",
      "board": null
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
      "slug": "geometry-queries",
      "name": "Geometry queries",
      "slot": 5,
      "top": "Geometry queries",
      "status": "built",
      "board": "docs/dashboards/geometry-queries/index.html"
    },
    {
      "slug": "color",
      "name": "Color",
      "slot": 6,
      "top": "Color",
      "status": "built",
      "board": "docs/dashboards/color/index.html"
    },
    {
      "slug": "geometry-value-core",
      "name": "Geometry value core",
      "slot": 3,
      "top": "Geometry value core",
      "status": "built",
      "board": "docs/dashboards/geometry-value-core/index.html"
    },
    {
      "slug": "box-model",
      "name": "Box model",
      "slot": 4,
      "top": "Box model",
      "status": "built",
      "board": "docs/dashboards/box-model/index.html"
    }
  ],
  "groups": [
    {
      "key": "7",
      "issue": 7,
      "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
      "board": "7-kotlin-multiplatform/dashboard.html"
    }
  ],
  "rows": [
    {
      "issue": 7,
      "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
      "state": "OPEN",
      "created": "2026-10-07",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 165,
          "repo": "SpartanLabsGaming/MyGameTools",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 4,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "7-kotlin-multiplatform/dashboard.html",
      "folder": "7-kotlin-multiplatform/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "4 of 8 units landed; #21 in progress; #41 up next.",
      "since": "2026-12-04T04:14:15Z",
      "updated": "2026-12-25T23:14:38Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 4,
        "total": 8
      },
      "active": false,
      "chain": {
        "total": 8,
        "landed": 4,
        "dropped": 0,
        "deferred": 1,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 21,
            "slug": "module-split",
            "step": "document"
          }
        ],
        "next": {
          "issue": 41,
          "slug": "build-framework",
          "blockedBy": [
            {
              "issue": 21
            },
            {
              "issue": 36,
              "repo": "SpartanLaboratories/.github"
            },
            {
              "issue": 68,
              "repo": "SpartanLaboratories/SpartanLabsBuildFramework"
            },
            {
              "issue": 20,
              "repo": "SpartanLaboratories/SpartanLabsBuildFramework"
            },
            {
              "issue": 15,
              "repo": "SpartanLaboratories/SpartanLabsBuildFramework"
            }
          ]
        },
        "units": [
          {
            "n": 1,
            "issue": 26,
            "name": "kotlin-logging 8.0.7",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 20,
            "name": "kotlin-logging in the JVM sources",
            "state": "done"
          },
          {
            "n": 3,
            "issue": 24,
            "name": "Version catalog",
            "state": "done"
          },
          {
            "n": 4,
            "issue": 25,
            "name": "Convention plugins and Dokka javadoc jars",
            "state": "done"
          },
          {
            "n": 5,
            "issue": 21,
            "name": "Module split: core, desktop and the umbrella",
            "state": "current"
          },
          {
            "n": 6,
            "issue": 41,
            "name": "The build on the organization's build framework",
            "state": "todo"
          },
          {
            "n": 7,
            "issue": 30,
            "name": "Review of the seven built units",
            "state": "todo"
          },
          {
            "n": 8,
            "issue": 31,
            "name": "Release 3.0.0",
            "state": "todo"
          }
        ]
      },
      "systemName": "Failure and logging seam, Gradle build, Test suite",
      "run": null,
      "group": "7",
      "order": 0
    },
    {
      "issue": 26,
      "title": "Depend on kotlin-logging 8.0.7",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "parent": 7,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 24,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T13:46:13Z",
          "hold": "enables"
        },
        {
          "issue": 20,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T12:11:31Z",
          "hold": "enables"
        }
      ],
      "board": "7-kotlin-multiplatform/26-kotlin-logging-version/dashboard.html",
      "folder": "7-kotlin-multiplatform/26-kotlin-logging-version/",
      "branch": null,
      "system": "gradle-build",
      "step": "landed",
      "detail": "Landed in PR #33.",
      "since": "2026-12-04T05:16:22Z",
      "updated": "2026-12-04T05:16:22Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "approved",
          "date": "2026-12-04",
          "at": "2026-12-04T04:52:25Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "report": "build/reports/tests/index.html",
          "reportCopy": "7-kotlin-multiplatform/26-kotlin-logging-version/ca070e8d/tests/index.html",
          "note": "No findings. The test review found the existing component tests of the failure helper a sound net for the dependency, and the code review confirmed the six version-only lines in the publication comparison. 1100 tests passed across the three targets (392 JVM, 354 JS, 354 Wasm), none failed or skipped, and the API dump check passed."
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 33,
        "merge": "b8d27582839986853d1d442470fa07ce7a7accae",
        "version": null,
        "date": "2026-12-04"
      },
      "reconciliation": null,
      "active": false,
      "systemName": "Gradle build",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-04T04:14:15Z",
            "to": "2026-12-04T04:41:01Z",
            "ms": 1606000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-04T04:41:01Z",
            "to": "2026-12-04T04:42:29Z",
            "ms": 88000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-04T04:42:29Z",
            "to": "2026-12-04T04:44:27Z",
            "ms": 118000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 50,
            "from": "2026-12-04T04:44:27Z",
            "to": "2026-12-04T04:52:25Z",
            "ms": 478000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-04T04:52:25Z",
            "to": "2026-12-04T05:15:38Z",
            "ms": 1393000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-04T05:15:38Z",
            "to": "2026-12-04T05:16:12Z",
            "ms": 34000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-04T05:16:12Z",
            "to": "2026-12-04T05:16:22Z",
            "ms": 10000
          }
        ],
        "activeMs": 3727000,
        "untimed": 1,
        "rows": 3,
        "asBuilt": {
          "as-planned": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "approved",
            "at": "2026-12-04T04:52:25Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-04T04:14:15Z",
        "merged": "2026-12-04T05:16:22Z"
      },
      "group": "7",
      "order": 1
    },
    {
      "issue": 20,
      "title": "Log through kotlin-logging in the JVM sources as well (MiscJvm.kt, UserActions.kt)",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-11",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 26,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-04T05:16:39Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "7-kotlin-multiplatform/20-jvm-logging/dashboard.html",
      "folder": "7-kotlin-multiplatform/20-jvm-logging/",
      "branch": null,
      "system": "misc-helpers",
      "step": "landed",
      "detail": "Landed in PR #37.",
      "since": "2026-12-05T12:11:15Z",
      "updated": "2026-12-05T12:11:15Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 37,
        "merge": "391938eb2c5ce0a01d69e886d5b3dc0cd0ab0da2",
        "version": null,
        "date": "2026-12-05"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Misc helpers",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-04T05:22:43Z",
            "to": "2026-12-04T05:52:39Z",
            "ms": 1796000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-04T05:52:39Z",
            "to": "2026-12-04T05:54:13Z",
            "ms": 94000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-04T05:54:13Z",
            "to": "2026-12-04T05:58:37Z",
            "ms": 264000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-04T05:58:37Z",
            "to": "2026-12-04T06:12:08Z",
            "ms": 811000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-04T06:12:08Z",
            "to": "2026-12-04T18:39:10Z",
            "ms": 44822000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-04T18:39:10Z",
            "to": "2026-12-04T18:52:55Z",
            "ms": 825000
          },
          {
            "step": "document",
            "label": "Document · visit 1",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-04T18:52:55Z",
            "to": "2026-12-04T19:50:11Z",
            "ms": 3436000
          },
          {
            "step": "document",
            "label": "Document · visit 2",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-05T12:04:51Z",
            "to": "2026-12-05T12:10:36Z",
            "ms": 345000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-05T12:10:36Z",
            "to": "2026-12-05T12:11:07Z",
            "ms": 31000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-05T12:11:07Z",
            "to": "2026-12-05T12:11:15Z",
            "ms": 8000
          }
        ],
        "activeMs": 52432000,
        "untimed": 1,
        "rows": 6,
        "asBuilt": {
          "amended": 3,
          "deviated": 1,
          "as-planned": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-04T06:12:08Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "approved",
            "at": "2026-12-04T18:52:55Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-04T05:22:43Z",
        "merged": "2026-12-05T12:11:15Z"
      },
      "group": "7",
      "order": 2
    },
    {
      "issue": 24,
      "title": "Keep dependency and plugin versions in a version catalog",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 26,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-04T05:16:39Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 25,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-06T20:19:57Z",
          "hold": "enables"
        }
      ],
      "board": "7-kotlin-multiplatform/24-version-catalog/dashboard.html",
      "folder": "7-kotlin-multiplatform/24-version-catalog/",
      "branch": null,
      "system": "version-catalog",
      "step": "landed",
      "detail": "Landed in PR #38.",
      "since": "2026-12-05T13:46:02Z",
      "updated": "2026-12-05T13:46:02Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-05",
          "at": "2026-12-05T13:09:23Z",
          "findings": {
            "test": 0,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "One minor finding, in the plan's proof and not in the build: the closing line of check B, which reads the catalog's kotlin-logging version back as 8.0.7, matched the library entry as well as the version line, so it printed two lines where the plan states one. It touches the dependency versions Row. No test set had anything to run: the change touches only the build scripts, and the identical publication files and resolved dependency graph show the library unaffected. The Correction anchored the check to the version line; the build is unchanged.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 38,
        "merge": "1f95fd8d72ad155a486f9f5b1ceaf541c913674f",
        "version": null,
        "date": "2026-12-05"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Version catalog",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-05T12:20:40Z",
            "to": "2026-12-05T12:58:52Z",
            "ms": 2292000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-05T12:58:52Z",
            "to": "2026-12-05T12:59:49Z",
            "ms": 57000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-05T12:59:49Z",
            "to": "2026-12-05T13:03:05Z",
            "ms": 196000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-05T13:03:05Z",
            "to": "2026-12-05T13:09:23Z",
            "ms": 378000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-05T13:09:23Z",
            "to": "2026-12-05T13:09:42Z",
            "ms": 19000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-05T13:09:42Z",
            "to": "2026-12-05T13:45:18Z",
            "ms": 2136000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-05T13:45:18Z",
            "to": "2026-12-05T13:46:00Z",
            "ms": 42000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-05T13:46:00Z",
            "to": "2026-12-05T13:46:02Z",
            "ms": 2000
          }
        ],
        "activeMs": 5122000,
        "untimed": 1,
        "rows": 11,
        "asBuilt": {
          "as-planned": 6,
          "amended": 5
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-05T13:09:23Z",
            "findings": {
              "test": 0,
              "code": 1
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-05T12:20:40Z",
        "merged": "2026-12-05T13:46:02Z"
      },
      "group": "7",
      "order": 3
    },
    {
      "issue": 25,
      "title": "Keep the shared build configuration in convention plugins",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 24,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T13:46:13Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 23,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "7-kotlin-multiplatform/25-convention-plugins/dashboard.html",
      "folder": "7-kotlin-multiplatform/25-convention-plugins/",
      "branch": null,
      "system": "build-logic",
      "step": "landed",
      "detail": "Landed in PR #39.",
      "since": "2026-12-06T20:20:36Z",
      "updated": "2026-12-06T20:20:36Z",
      "qa": [
        {
          "note": "5 findings (1 minor, 4 other; 5 test), none in the code. The code is correct against the plan; the tests leave gaps: no test reaches the catalog helper's miss branches or the shared cleanup task's reuse branch, the build-logic tests are bound to one test set, no test fixes that set names are case-sensitive, and the configuration cache was not exercised on the API-reference and rehearsal tasks.",
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-06",
          "at": "2026-12-06T17:26:17Z",
          "findings": {
            "test": 5,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 4
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "7-kotlin-multiplatform/25-convention-plugins/ca070e8d/tests/index.html"
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-06",
          "at": "2026-12-06T18:52:17Z",
          "findings": {
            "test": 6,
            "code": 0
          },
          "severity": {
            "minor": 6,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "6 findings (6 minor; 6 test), none in the code. The code matches the revised plan, and the first review's gaps are closed; six small gaps are left. The rehearsal tests reach child projects only, not the root project the build applies the convention to; no test pins the test classes to their sets' packages; the seven set names are kept in more than one list; and the plan's test plan does not name the pre-commit check, does not record the configuration cache on the API-reference tasks, and does not list the test-set selection among its manual proofs. They are fixed on the spot, with no further review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 39,
        "merge": "56d93e989e1cd0b931dbcd35798f134d68a198e0",
        "version": null,
        "date": "2026-12-06"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Build logic",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-05T14:41:31Z",
            "to": "2026-12-05T14:59:44Z",
            "ms": 1093000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-05T16:51:36Z",
            "to": "2026-12-05T16:54:02Z",
            "ms": 146000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 50,
            "from": "2026-12-05T16:54:02Z",
            "to": "2026-12-05T17:09:18Z",
            "ms": 916000
          },
          {
            "step": "plan",
            "label": "Plan · visit 3",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-05T17:09:18Z",
            "to": "2026-12-05T17:18:11Z",
            "ms": 533000
          },
          {
            "step": "plan",
            "label": "Plan · visit 4",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-06T15:47:51Z",
            "to": "2026-12-06T16:53:49Z",
            "ms": 3958000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-06T16:53:49Z",
            "to": "2026-12-06T16:54:57Z",
            "ms": 68000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-06T16:54:57Z",
            "to": "2026-12-06T17:11:55Z",
            "ms": 1018000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-06T17:11:55Z",
            "to": "2026-12-06T17:26:17Z",
            "ms": 862000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-06T17:26:17Z",
            "to": "2026-12-06T18:34:29Z",
            "ms": 4092000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-06T18:34:29Z",
            "to": "2026-12-06T18:52:17Z",
            "ms": 1068000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-06T18:52:17Z",
            "to": "2026-12-06T19:04:26Z",
            "ms": 729000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-06T19:04:26Z",
            "to": "2026-12-06T20:19:12Z",
            "ms": 4486000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-06T20:19:12Z",
            "to": "2026-12-06T20:19:32Z",
            "ms": 20000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-06T20:19:32Z",
            "to": "2026-12-06T20:19:45Z",
            "ms": 13000
          }
        ],
        "activeMs": 19002000,
        "untimed": 1,
        "rows": 13,
        "asBuilt": {
          "amended": 6,
          "as-planned": 6,
          "deviated": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-06T17:26:17Z",
            "findings": {
              "test": 5,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-06T18:52:17Z",
            "findings": {
              "test": 6,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-05T14:41:31Z",
        "merged": "2026-12-06T20:19:45Z"
      },
      "group": "7",
      "order": 4
    },
    {
      "issue": 21,
      "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
      "state": "OPEN",
      "created": "2026-11-11",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 20,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T12:11:31Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 25,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-06T20:19:57Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 41,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 30,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "7-kotlin-multiplatform/21-module-split/dashboard.html",
      "folder": "7-kotlin-multiplatform/21-module-split/",
      "branch": "feat/issue-21-module-split",
      "system": "module-layout-and-published-shape",
      "step": "document",
      "detail": "Document: 6 of 7 stages done; Document commit current.",
      "since": "2026-12-26T04:32:43Z",
      "updated": "2026-12-26T06:19:23Z",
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
          "route": "on-the-spot",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": null,
        "total": null
      },
      "active": true,
      "systemName": "Module layout and published shape",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-25T23:14:38Z",
            "to": "2026-12-26T01:21:57Z",
            "ms": 7639000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-26T01:21:57Z",
            "to": "2026-12-26T01:22:56Z",
            "ms": 59000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-26T01:22:56Z",
            "to": "2026-12-26T01:32:03Z",
            "ms": 547000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T01:32:03Z",
            "to": "2026-12-26T01:43:41Z",
            "ms": 698000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T01:43:41Z",
            "to": "2026-12-26T02:33:46Z",
            "ms": 3005000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T02:33:46Z",
            "to": "2026-12-26T02:55:19Z",
            "ms": 1293000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T02:55:19Z",
            "to": "2026-12-26T03:31:00Z",
            "ms": 2141000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T03:31:00Z",
            "to": "2026-12-26T03:59:07Z",
            "ms": 1687000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T03:59:07Z",
            "to": "2026-12-26T03:59:36Z",
            "ms": 29000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T04:18:27Z",
            "to": "2026-12-26T04:32:43Z",
            "ms": 856000
          }
        ],
        "activeMs": 17954000,
        "untimed": 2,
        "rows": 13,
        "asBuilt": {
          "as-planned": 5,
          "amended": 8
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-26T01:43:41Z",
            "findings": {
              "documentation": 0,
              "test": 7,
              "code": 2
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-26T02:55:19Z",
            "findings": {
              "documentation": 0,
              "test": 3,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-26T03:59:07Z",
            "findings": {
              "documentation": 0,
              "test": 5,
              "code": 1
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-25T23:14:38Z",
        "merged": null
      },
      "group": "7",
      "order": 5
    },
    {
      "issue": 41,
      "title": "Move the build of 3.0.0 onto the build framework",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 21,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 15,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 68,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 36,
          "repo": "SpartanLaboratories/.github",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        }
      ],
      "blocks": [
        {
          "issue": 30,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 65,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "build-logic",
      "step": null,
      "detail": "Filed as #41; its run has not started. It starts once #21 has landed and the releases it waits for are out.",
      "qa": [],
      "qaMax": null,
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [
        {
          "issue": 21
        },
        {
          "issue": 36,
          "repo": "SpartanLaboratories/.github"
        },
        {
          "issue": 68,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework"
        },
        {
          "issue": 15,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework"
        },
        {
          "issue": 15,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework"
        },
        {
          "issue": 68,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework"
        },
        {
          "issue": 36,
          "repo": "SpartanLaboratories/.github"
        }
      ],
      "systemName": "Build logic",
      "run": null,
      "group": "7",
      "order": 6
    },
    {
      "issue": 30,
      "title": "Review the seven built units of 3.0.0 against the test sets, their plans and the documentation standard",
      "state": "OPEN",
      "created": "2026-11-23",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 41,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "test-suite",
      "step": null,
      "detail": "Filed as #30; its run has not started. It starts once #21 and #41 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Test suite",
      "run": null,
      "group": "7",
      "order": 7
    },
    {
      "issue": 31,
      "title": "Release GeneralTools 3.0.0",
      "state": "OPEN",
      "created": "2026-11-23",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 41,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 30,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 25,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-06T20:19:57Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 24,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T13:46:13Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 20,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T12:11:31Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 26,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-04T05:16:39Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "publication-proof-and-release-set",
      "step": null,
      "detail": "Filed as #31; its run has not started. It starts once #21, #41 and #30 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Publication proof and release set",
      "run": null,
      "group": "7",
      "order": 8
    },
    {
      "issue": 23,
      "title": "Set the Java floor apart from the toolchain and guard it in check",
      "state": "OPEN",
      "created": "2026-11-21",
      "parent": 41,
      "waitsOn": [
        {
          "issue": 25,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-06T20:19:57Z",
          "build": "pre-built",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "java-floor",
      "step": null,
      "detail": "No unit of its own any more: #23 is settled with the build's move onto the build framework (#41), whose plugins bring the floor's setting and its guard. Until #41 lands, one constant, 17, drives the toolchain, the class-file target and the published attribute, and nothing in `check` guards it.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Java floor",
      "run": null,
      "group": "7",
      "order": 9
    }
  ],
  "roadmap": [
    {
      "issue": 7,
      "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
      "state": "OPEN",
      "board": "7-kotlin-multiplatform/dashboard.html",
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
          "issue": 30,
          "title": "Review the seven built units of 3.0.0 against the test sets, their plans and the documentation standard",
          "state": "OPEN"
        },
        {
          "issue": 31,
          "title": "Release GeneralTools 3.0.0",
          "state": "OPEN"
        },
        {
          "issue": 41,
          "title": "Move the build of 3.0.0 onto the build framework",
          "state": "OPEN"
        }
      ]
    },
    {
      "issue": 41,
      "title": "Move the build of 3.0.0 onto the build framework",
      "state": "OPEN",
      "board": null,
      "items": [
        {
          "issue": 23,
          "title": "Set the Java floor apart from the toolchain and guard it in check",
          "state": "OPEN"
        },
        {
          "issue": 17,
          "title": "Make the root GeneralTools artifact usable from plain Maven",
          "state": "OPEN"
        }
      ]
    }
  ],
  "unscheduled": [
    {
      "issue": 42,
      "title": "The state board records the adoption state of the build",
      "labels": [],
      "created": "2026-12-25",
      "system": "gradle-build"
    },
    {
      "issue": 40,
      "title": "The published POM's SCM connection uses git://, which GitHub no longer serves",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-23",
      "system": "gradle-build"
    },
    {
      "issue": 36,
      "title": "Declare the checked exceptions of the JVM helpers with @Throws",
      "labels": [],
      "created": "2026-12-04",
      "system": "desktop-edge"
    },
    {
      "issue": 35,
      "title": "UserActionsTest leaves three temporary files behind on every run",
      "labels": [],
      "created": "2026-12-04",
      "system": "test-suite"
    },
    {
      "issue": 34,
      "title": "Remove or expose the unused input helpers of UserActions",
      "labels": [],
      "created": "2026-12-04",
      "system": "desktop-edge"
    },
    {
      "issue": 32,
      "title": "Trial: Kotest's assertion library on top of JUnit 5 and kotlin.test (jvm, js, wasmJs)",
      "labels": [],
      "created": "2026-11-30",
      "system": "test-suite"
    },
    {
      "issue": 29,
      "title": "onException does not recover subclasses of the listed exceptions",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-23",
      "system": "misc-helpers"
    },
    {
      "issue": 28,
      "title": "screenshotBrowser captures a fixed area after a fixed delay, not the browser content area",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-23",
      "system": "desktop-edge"
    },
    {
      "issue": 27,
      "title": "Segment checks accept infinite coordinates though documented to reject non-finite segments",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-23",
      "system": "geometry-queries"
    },
    {
      "issue": 22,
      "title": "Group imports as the Commenting page sets out",
      "labels": [],
      "created": "2026-11-21",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 19,
      "title": "Generate API docs with Dokka: javadoc jar and GitHub Pages site",
      "labels": [],
      "created": "2026-11-08",
      "system": "gradle-build"
    },
    {
      "issue": 18,
      "title": "Cache Node and Yarn downloads in CI",
      "labels": [],
      "created": "2026-10-20",
      "system": "gradle-build"
    },
    {
      "issue": 16,
      "title": "Add a Color factory that returns a Result",
      "labels": [],
      "created": "2026-10-20",
      "system": "color"
    },
    {
      "issue": 15,
      "title": "Add immutable counterparts for Point and Segment",
      "labels": [],
      "created": "2026-10-20",
      "system": "geometry-value-core"
    },
    {
      "issue": 14,
      "title": "Add a screenshotArea overload that takes an AxisAlignedBox",
      "labels": [],
      "created": "2026-10-20",
      "system": "desktop-edge"
    },
    {
      "issue": 13,
      "title": "Add toImmutable() for every AxisAlignedBox",
      "labels": [],
      "created": "2026-10-20",
      "system": "box-model"
    },
    {
      "issue": 12,
      "title": "Add a compile-fail test for TwoDoubles' subclassing opt-in",
      "labels": [],
      "created": "2026-10-20",
      "system": "test-suite"
    },
    {
      "issue": 11,
      "title": "Make EPSILON a parameter of the geometry functions that use it",
      "labels": [],
      "created": "2026-10-20",
      "system": "geometry-queries"
    },
    {
      "issue": 8,
      "title": "Read-only views for Point and Square so libraries can expose geometry without copying",
      "labels": [
        "enhancement"
      ],
      "created": "2026-10-08",
      "system": "box-model"
    }
  ]
}
);
