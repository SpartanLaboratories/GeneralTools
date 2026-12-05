/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "generated": "2026-12-05T13:40:44Z",
  "asOf": "2026-12-05",
  "tree": {
    "ref": "fix/issue-24-version-catalog",
    "sha": "fe0d795"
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
      "status": "planned",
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
      "slug": "module-layout-and-published-shape",
      "name": "Module layout and published shape",
      "slot": 1,
      "top": "Gradle build",
      "status": "planned",
      "board": null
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
      "detail": "2 of 8 units landed; #24 in progress; #25 up next.",
      "since": "2026-12-04T04:14:15Z",
      "updated": "2026-12-05T12:37:19Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 2,
        "total": 8
      },
      "active": false,
      "chain": {
        "total": 8,
        "landed": 2,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 24,
            "slug": "version-catalog",
            "step": "document"
          }
        ],
        "next": {
          "issue": 25,
          "slug": "convention-plugins",
          "blockedBy": [
            {
              "issue": 24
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
            "state": "current"
          },
          {
            "n": 4,
            "issue": 25,
            "name": "Convention plugins and Dokka javadoc jars",
            "state": "todo"
          },
          {
            "n": 5,
            "issue": 23,
            "name": "Java floor 17, guarded in check",
            "state": "todo"
          },
          {
            "n": 6,
            "issue": 21,
            "name": "Module split: core, desktop and the umbrella",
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
          "state": "OPEN",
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
      "state": "OPEN",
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
          "hold": "blocks"
        },
        {
          "issue": 25,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "7-kotlin-multiplatform/24-version-catalog/dashboard.html",
      "folder": "7-kotlin-multiplatform/24-version-catalog/",
      "branch": "fix/issue-24-version-catalog",
      "system": "version-catalog",
      "step": "document",
      "detail": "Document: 4 of 6 tasks done; State boards current.",
      "since": "2026-12-05T13:09:42Z",
      "updated": "2026-12-05T13:34:17Z",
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
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": null,
        "total": null
      },
      "active": true,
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
          }
        ],
        "activeMs": 2942000,
        "untimed": 1,
        "rows": 11,
        "asBuilt": {
          "as-planned": 9,
          "pending": 2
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
        "merged": null
      },
      "group": "7",
      "order": 3
    },
    {
      "issue": 25,
      "title": "Keep the shared build configuration in convention plugins",
      "state": "OPEN",
      "created": "2026-11-21",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 24,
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
        },
        {
          "issue": 23,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "build-logic",
      "step": null,
      "detail": "Not started; maps to the existing issue #25.",
      "qa": [],
      "qaMax": null,
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [
        {
          "issue": 24
        }
      ],
      "systemName": "Build logic",
      "run": null,
      "group": "7",
      "order": 4
    },
    {
      "issue": 23,
      "title": "Set the Java floor apart from the toolchain and guard it in check",
      "state": "OPEN",
      "created": "2026-11-21",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 25,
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
        },
        {
          "issue": 21,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "java-floor",
      "step": null,
      "detail": "Not started; maps to the existing issue #23.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Java floor",
      "run": null,
      "group": "7",
      "order": 5
    },
    {
      "issue": 21,
      "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
      "state": "OPEN",
      "created": "2026-11-11",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 23,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 20,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T12:11:31Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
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
      "board": null,
      "folder": null,
      "branch": null,
      "system": "module-layout-and-published-shape",
      "step": null,
      "detail": "Not started; maps to the existing issue #21, with #17 folded in.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Module layout and published shape",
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
      "detail": "Filed as #30; its run has not started. It starts once #21 has landed.",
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
          "issue": 23,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 25,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 24,
          "state": "OPEN",
          "build": "blocking",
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
      "detail": "Filed as #31; its run has not started. It starts once #26, #20, #24, #25, #23, #21 and #30 have landed.",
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
    {
      "issue": 21,
      "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
      "state": "OPEN",
      "board": null,
      "items": [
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
