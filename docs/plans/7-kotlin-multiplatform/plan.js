/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "issue": 7,
  "slug": "7-kotlin-multiplatform",
  "folder": "docs/plans/7-kotlin-multiplatform",
  "kind": "tracking",
  "title": "Kotlin Multiplatform",
  "issueTitle": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
  "function": "GeneralTools ships as a JVM-only jar, so the common code of new Kotlin Multiplatform libraries cannot use its `Color` and geometry types. The issue asks for a multiplatform build with `Color` and the geometry package in common code, the JVM-only helpers kept on the JVM, and a release to Maven Central. The design makes it release `3.0.0`: Kotlin Multiplatform with `jvm`, `js` and `wasmJs` targets, a fixed set of ten API breaks proved against the `2.2.0` API dump, and an immutable box copy that also resolves #8. Seven units of it, from the multiplatform build to the `Misc` and `Color` breaks, are already on the feature branch, built and not yet merged; the board's baseline is the branch as it stands, so they are part of it and are not Rows of this board. This run amended the architecture for six issues that belong on the branch before it merges (#20, #21, #23, #24, #25, #26, with #17 folded into the module split): three modules published at one version, `GeneralTools-core`, `GeneralTools-desktop` and a source-less `GeneralTools` umbrella over both; a version catalog; convention plugins with Dokka javadoc jars; and a Java floor of 17 guarded in `check`. The board's Rows are the eight units of work still to do, in landing order: those six issues, a review of the seven built units, and the release. Each lands into the feature branch, and one merge to master at the end is the 3.0.0 landing.",
  "status": "building",
  "sized": "2026-11-22T02:23:17Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-7-kotlin-multiplatform",
  "baseline": {
    "ref": "feat/issue-7-kotlin-multiplatform",
    "sha": "29dd4ff020ea865798c9d1d11d083b2e2a118f7c",
    "date": "2026-11-21"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "failure-and-logging-seam",
      "name": "Failure and logging seam",
      "slot": 2,
      "top": "Failure and logging seam",
      "status": "built",
      "board": "docs/dashboards/failure-and-logging-seam/index.html"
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
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-04T04:14:15Z",
    "updated": "2026-12-05T14:41:31Z",
    "detail": "3 of 8 units landed; #25 in progress; #23 up next.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "architecture",
      "document",
      "landing",
      "merge",
      "sub-issues",
      "implementation",
      "landed"
    ],
    "current": [
      "convention-plugins.built"
    ],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "Where do the remaining units land?",
        "options": [
          "The feature branch is the base: each remaining unit lands into it, and one merge to master at the end is the 3.0.0 landing.",
          "The branch merges to master first with the version held, and each remaining unit then lands on master.",
          "The branch merges to master as built, at 3.0.0, before the module split."
        ],
        "answer": "The first option: the remaining units land into the feature branch, and one merge to master at the end is the 3.0.0 landing.",
        "asked": "2026-11-22T02:47:08Z",
        "answered": "2026-11-22T03:04:14Z"
      },
      {
        "text": "How is 3.0.0 released?",
        "options": [
          "Staged and by hand, for 3.0.0 only: upload, checks against the staged deployment, the Publish click, then the tag.",
          "The standing automatic release at the final landing, with the pre-publish checks run before it against a file-repository publication of the same tree."
        ],
        "answer": "The second option: the standing automatic release at the final landing, after the pre-publish checks have run against a file-repository publication of the same tree.",
        "asked": "2026-11-22T02:47:08Z",
        "answered": "2026-11-22T03:04:14Z"
      },
      {
        "text": "Do the seven units already built go through today's quality and documentation steps?",
        "options": [
          "As a review unit of its own, after the module split and before the release.",
          "Folded into the release unit, over the whole branch.",
          "Taken as built, with only the CHANGELOG entries and the boards added."
        ],
        "answer": "The first option: a review unit of their own, after the module split and before the release.",
        "asked": "2026-11-22T02:47:08Z",
        "answered": "2026-11-22T03:04:14Z"
      },
      {
        "text": "After the module split, what are the artifacts, and what does io.github.spartanlaboratories:GeneralTools resolve to in 3.0.0?",
        "options": [
          "GeneralTools-core and GeneralTools-desktop, with a source-less GeneralTools artifact depending on both.",
          "generaltools-core and generaltools-desktop, with a source-less GeneralTools artifact depending on both.",
          "generaltools-core and generaltools-desktop, and no GeneralTools 3.0.0."
        ],
        "answer": "The first option: GeneralTools-core and GeneralTools-desktop, with a source-less GeneralTools artifact depending on both.",
        "asked": "2026-11-22T02:47:08Z",
        "answered": "2026-11-22T03:04:14Z"
      },
      {
        "text": "Do the artifacts share one version?",
        "options": [
          "One 3.0.0 for every artifact, with a bare 3.0.0 tag.",
          "A version per module, with a tag per module."
        ],
        "answer": "The first option: one 3.0.0 for every artifact, with a bare 3.0.0 tag.",
        "asked": "2026-11-22T02:47:08Z",
        "answered": "2026-11-22T03:04:14Z"
      },
      {
        "text": "How much of #19 (Dokka) joins 3.0.0?",
        "options": [
          "The Dokka javadoc jar only; the CI job, the site and its branding follow 3.0.0 on master.",
          "All of #19, as a unit before the release.",
          "None of it: 3.0.0 ships an empty javadoc jar."
        ],
        "answer": "The first option: the Dokka javadoc jar only; the CI job, the site and its branding follow 3.0.0 on master.",
        "asked": "2026-11-22T02:47:08Z",
        "answered": "2026-11-22T03:04:14Z"
      },
      {
        "text": "When is #22 (import grouping) done?",
        "options": [
          "After 3.0.0 lands on master; the remaining units write their new files to the grouping from the start.",
          "As a unit on the branch, after the module split."
        ],
        "answer": "The first option: after 3.0.0 lands on master, the remaining units writing their new files to the grouping from the start.",
        "asked": "2026-11-22T02:47:08Z",
        "answered": "2026-11-22T03:04:14Z"
      },
      {
        "text": "Are the fourteen recommended changes to the documents made as recommended?",
        "options": [
          "All of them, with the as-built record reworded when it is reconciled at the final landing.",
          "All of them, with the as-built record reworded now."
        ],
        "answer": "The first option: all of them, with the as-built record reworded when it is reconciled at the final landing.",
        "asked": "2026-11-22T02:47:08Z",
        "answered": "2026-11-22T03:04:14Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "sub-issues-filed",
      "at": "2026-11-23T00:25:40Z",
      "note": "final: filing done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-11-22T02:23:17Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-11-22T02:23:17Z",
          "ended": "2026-11-22T02:47:08Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-11-22T02:23:17Z"
          },
          "detail": "Amending the architecture, `architecture.md`, for the six issues that belong on the branch before it merges (#20, #21, #23, #24, #25, #26), after checking it against the branch as built. The remaining units and their order are settled with the release last.",
          "interview": [
            {
              "text": "Where do the remaining units land?",
              "options": [
                "The feature branch is the base: each remaining unit lands into it, and one merge to master at the end is the 3.0.0 landing.",
                "The branch merges to master first with the version held, and each remaining unit then lands on master.",
                "The branch merges to master as built, at 3.0.0, before the module split."
              ],
              "answer": "The first option: the remaining units land into the feature branch, and one merge to master at the end is the 3.0.0 landing.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "How is 3.0.0 released?",
              "options": [
                "Staged and by hand, for 3.0.0 only: upload, checks against the staged deployment, the Publish click, then the tag.",
                "The standing automatic release at the final landing, with the pre-publish checks run before it against a file-repository publication of the same tree."
              ],
              "answer": "The second option: the standing automatic release at the final landing, after the pre-publish checks have run against a file-repository publication of the same tree.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "Do the seven units already built go through today's quality and documentation steps?",
              "options": [
                "As a review unit of its own, after the module split and before the release.",
                "Folded into the release unit, over the whole branch.",
                "Taken as built, with only the CHANGELOG entries and the boards added."
              ],
              "answer": "The first option: a review unit of their own, after the module split and before the release.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "After the module split, what are the artifacts, and what does io.github.spartanlaboratories:GeneralTools resolve to in 3.0.0?",
              "options": [
                "GeneralTools-core and GeneralTools-desktop, with a source-less GeneralTools artifact depending on both.",
                "generaltools-core and generaltools-desktop, with a source-less GeneralTools artifact depending on both.",
                "generaltools-core and generaltools-desktop, and no GeneralTools 3.0.0."
              ],
              "answer": "The first option: GeneralTools-core and GeneralTools-desktop, with a source-less GeneralTools artifact depending on both.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "Do the artifacts share one version?",
              "options": [
                "One 3.0.0 for every artifact, with a bare 3.0.0 tag.",
                "A version per module, with a tag per module."
              ],
              "answer": "The first option: one 3.0.0 for every artifact, with a bare 3.0.0 tag.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "How much of #19 (Dokka) joins 3.0.0?",
              "options": [
                "The Dokka javadoc jar only; the CI job, the site and its branding follow 3.0.0 on master.",
                "All of #19, as a unit before the release.",
                "None of it: 3.0.0 ships an empty javadoc jar."
              ],
              "answer": "The first option: the Dokka javadoc jar only; the CI job, the site and its branding follow 3.0.0 on master.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "When is #22 (import grouping) done?",
              "options": [
                "After 3.0.0 lands on master; the remaining units write their new files to the grouping from the start.",
                "As a unit on the branch, after the module split."
              ],
              "answer": "The first option: after 3.0.0 lands on master, the remaining units writing their new files to the grouping from the start.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "Are the fourteen recommended changes to the documents made as recommended?",
              "options": [
                "All of them, with the as-built record reworded when it is reconciled at the final landing.",
                "All of them, with the as-built record reworded now."
              ],
              "answer": "The first option: all of them, with the as-built record reworded when it is reconciled at the final landing.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-11-22T03:04:14Z",
          "ended": "2026-11-22T03:07:46Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-11-22T03:04:14Z"
          },
          "detail": "The remaining units land into the feature branch, and one merge to master at the end is the 3.0.0 landing. 3.0.0 is released by the standing automatic release at that landing, after the pre-publish checks have run against a file-repository publication of the same tree. The seven units already built get a review unit of their own, after the module split and before the release. The artifacts are GeneralTools-core and GeneralTools-desktop with a source-less GeneralTools artifact depending on both, all at one version. Of #19 only the Dokka javadoc jar joins 3.0.0, and #22 follows it on master. The fourteen recommended document changes are made, the as-built record being reworded when it is reconciled at the final landing.",
          "interview": [
            {
              "text": "Where do the remaining units land?",
              "options": [
                "The feature branch is the base: each remaining unit lands into it, and one merge to master at the end is the 3.0.0 landing.",
                "The branch merges to master first with the version held, and each remaining unit then lands on master.",
                "The branch merges to master as built, at 3.0.0, before the module split."
              ],
              "answer": "The first option: the remaining units land into the feature branch, and one merge to master at the end is the 3.0.0 landing.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "How is 3.0.0 released?",
              "options": [
                "Staged and by hand, for 3.0.0 only: upload, checks against the staged deployment, the Publish click, then the tag.",
                "The standing automatic release at the final landing, with the pre-publish checks run before it against a file-repository publication of the same tree."
              ],
              "answer": "The second option: the standing automatic release at the final landing, after the pre-publish checks have run against a file-repository publication of the same tree.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "Do the seven units already built go through today's quality and documentation steps?",
              "options": [
                "As a review unit of its own, after the module split and before the release.",
                "Folded into the release unit, over the whole branch.",
                "Taken as built, with only the CHANGELOG entries and the boards added."
              ],
              "answer": "The first option: a review unit of their own, after the module split and before the release.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "After the module split, what are the artifacts, and what does io.github.spartanlaboratories:GeneralTools resolve to in 3.0.0?",
              "options": [
                "GeneralTools-core and GeneralTools-desktop, with a source-less GeneralTools artifact depending on both.",
                "generaltools-core and generaltools-desktop, with a source-less GeneralTools artifact depending on both.",
                "generaltools-core and generaltools-desktop, and no GeneralTools 3.0.0."
              ],
              "answer": "The first option: GeneralTools-core and GeneralTools-desktop, with a source-less GeneralTools artifact depending on both.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "Do the artifacts share one version?",
              "options": [
                "One 3.0.0 for every artifact, with a bare 3.0.0 tag.",
                "A version per module, with a tag per module."
              ],
              "answer": "The first option: one 3.0.0 for every artifact, with a bare 3.0.0 tag.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "How much of #19 (Dokka) joins 3.0.0?",
              "options": [
                "The Dokka javadoc jar only; the CI job, the site and its branding follow 3.0.0 on master.",
                "All of #19, as a unit before the release.",
                "None of it: 3.0.0 ships an empty javadoc jar."
              ],
              "answer": "The first option: the Dokka javadoc jar only; the CI job, the site and its branding follow 3.0.0 on master.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "When is #22 (import grouping) done?",
              "options": [
                "After 3.0.0 lands on master; the remaining units write their new files to the grouping from the start.",
                "As a unit on the branch, after the module split."
              ],
              "answer": "The first option: after 3.0.0 lands on master, the remaining units writing their new files to the grouping from the start.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            },
            {
              "text": "Are the fourteen recommended changes to the documents made as recommended?",
              "options": [
                "All of them, with the as-built record reworded when it is reconciled at the final landing.",
                "All of them, with the as-built record reworded now."
              ],
              "answer": "The first option: all of them, with the as-built record reworded when it is reconciled at the final landing.",
              "asked": "2026-11-22T02:47:08Z",
              "answered": "2026-11-22T03:04:14Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2026-11-22T03:07:46Z",
          "ended": "2026-11-22T03:49:09Z",
          "endedBy": "researched",
          "to": "architecture",
          "event": {
            "name": "verification-started",
            "at": "2026-11-22T03:40:04Z"
          },
          "detail": "Research: verifying 3 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-11-22T03:07:46Z",
              "research": "2026-11-22T03:09:41Z",
              "verification": "2026-11-22T03:40:04Z",
              "complete": "2026-11-22T03:49:09Z"
            }
          },
          "questions": [
            {
              "question": "published-shape-after-the-split",
              "rows": [],
              "findings": "research/published-shape-after-the-split.md",
              "state": "complete",
              "started": "2026-11-22T03:09:41Z",
              "returned": "2026-11-22T03:37:59Z"
            },
            {
              "question": "build-logic-and-version-catalog",
              "rows": [],
              "findings": "research/build-logic-and-version-catalog.md",
              "state": "complete",
              "started": "2026-11-22T03:09:41Z",
              "returned": "2026-11-22T03:37:59Z"
            },
            {
              "question": "java-floor-on-a-multiplatform-jvm-target",
              "rows": [],
              "findings": "research/java-floor-on-a-multiplatform-jvm-target.md",
              "state": "complete",
              "started": "2026-11-22T03:09:41Z",
              "returned": "2026-11-22T03:37:59Z"
            }
          ]
        }
      ],
      "architecture": [
        {
          "since": "2026-11-22T03:49:09Z",
          "ended": "2026-11-22T04:22:01Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-11-22T04:20:30Z"
          },
          "detail": "The design was accepted after four corrections made in place: the test-set wording, a release-set wiring that cannot form a task cycle, an unsupported claim about other libraries removed, and the record of the built units reconciled by the release unit rather than the review.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-11-22T03:49:09Z",
                "finished": "2026-11-22T04:16:50Z",
                "report": "The amended design keeps the seven built units as the baseline and adds a version catalog, convention plugins, a Java floor guarded in check, and three published modules (a multiplatform core, a desktop module and a source-less GeneralTools umbrella), with eight units left to land, the review of the built units and the release last."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-11-22T04:16:50Z",
                "finished": "2026-11-22T04:20:30Z",
                "report": "The design was accepted after four corrections made in place: the test-set wording, a release-set wiring that cannot form a task cycle, an unsupported claim about other libraries removed, and the record of the built units reconciled by the release unit rather than the review.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-11-22T04:20:30Z"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Is the amended architecture approved?",
              "options": [
                "As proposed.",
                "With changes.",
                "Reconsidered."
              ],
              "answer": null,
              "asked": "2026-11-22T04:22:01Z",
              "answered": "2026-11-22T22:49:01Z"
            },
            {
              "text": "Are the eight remaining units approved as the sub-issues of #7, six of them existing issues linked and two filed new?",
              "options": [
                "As listed.",
                "With changes."
              ],
              "answer": null,
              "asked": "2026-11-22T04:22:01Z",
              "answered": "2026-11-22T22:49:01Z"
            },
            {
              "text": "How do this issue's planning documents reach master?",
              "options": [
                "On the integration branch, reaching master with the release landing; the sub-issues are filed and linked without a documents landing first.",
                "On a documents-only branch cut from master, reconciled with the integration branch at the release landing."
              ],
              "answer": null,
              "asked": "2026-11-22T04:22:01Z",
              "answered": "2026-11-22T22:49:01Z"
            },
            {
              "text": "When the existing issues are linked, are any of them amended?",
              "options": [
                "A comment on #25 saying the unit also brings the Dokka javadoc jar and the rehearsal repository.",
                "#23 retitled, since its floor lands on the integration branch rather than straight on master."
              ],
              "answer": null,
              "asked": "2026-11-22T04:22:01Z",
              "answered": "2026-11-22T22:49:01Z"
            }
          ]
        },
        {
          "since": "2026-11-22T22:49:01Z",
          "ended": "2026-11-22T23:02:14Z",
          "endedBy": "plan-accepted",
          "to": "document",
          "event": {
            "name": "architecture-signed-off",
            "at": "2026-11-22T22:49:01Z"
          },
          "detail": "The amended architecture is approved as proposed, with its eight remaining units in landing order: the kotlin-logging version, JVM logging, the version catalog, convention plugins, the Java floor, the module split, the review of the built units, and the release.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-11-22T03:49:09Z",
                "finished": "2026-11-22T04:16:50Z",
                "report": "The amended design keeps the seven built units as the baseline and adds a version catalog, convention plugins, a Java floor guarded in check, and three published modules (a multiplatform core, a desktop module and a source-less GeneralTools umbrella), with eight units left to land, the review of the built units and the release last."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-11-22T04:16:50Z",
                "finished": "2026-11-22T04:20:30Z",
                "report": "The design was accepted after four corrections made in place: the test-set wording, a release-set wiring that cannot form a task cycle, an unsupported claim about other libraries removed, and the record of the built units reconciled by the release unit rather than the review.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-11-22T04:20:30Z",
                "finished": "2026-11-22T22:49:01Z",
                "report": "The amended architecture is approved as proposed, with its eight remaining units in landing order: the kotlin-logging version, JVM logging, the version catalog, convention plugins, the Java floor, the module split, the review of the built units, and the release."
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-11-22T22:49:01Z",
                "finished": "2026-11-22T23:02:14Z",
                "report": "The consequences of the amended design are written in impact.md: the published coordinates and artifacts, the blast radius on consumers, the adoption of the new build pieces, and the follow-ups left after 3.0.0."
              }
            ]
          }
        }
      ],
      "document": [
        {
          "since": "2026-11-22T23:02:14Z",
          "ended": "2026-11-23T00:18:04Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-11-23T00:13:01Z",
            "note": "3 of 3 tasks done"
          },
          "detail": "Document: 3 of 3 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-11-22T23:02:50Z",
                "finished": "2026-11-22T23:04:31Z",
                "report": "The architecture and impact.md are confirmed final; one sentence of impact.md on the Dokka task was reworded to agree with the architecture, which keeps that task out of check."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-11-22T23:06:07Z",
                "finished": "2026-11-23T00:09:59Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-11-23T00:09:59Z",
                "finished": "2026-11-23T00:13:01Z"
              }
            ]
          },
          "held": true
        },
        {
          "since": "2026-11-23T00:21:39Z",
          "ended": "2026-11-23T00:25:09Z",
          "endedBy": "sub-issues-filed",
          "to": "sub-issues",
          "event": {
            "name": "resumed",
            "at": "2026-11-23T00:21:39Z"
          },
          "detail": "The integration-branch route is granted; the sub-issues are being filed and linked.",
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-11-22T23:02:50Z",
                "finished": "2026-11-22T23:04:31Z",
                "report": "The architecture and impact.md are confirmed final; one sentence of impact.md on the Dokka task was reworded to agree with the architecture, which keeps that task out of check."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-11-22T23:06:07Z",
                "finished": "2026-11-23T00:09:59Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-11-23T00:09:59Z",
                "finished": "2026-11-23T00:13:01Z"
              }
            ]
          }
        }
      ],
      "sub-issues": [
        {
          "since": "2026-11-23T00:25:09Z",
          "ended": "2026-12-04T04:14:15Z",
          "endedBy": "sized",
          "to": "implementation",
          "event": {
            "name": "sub-issues-filed",
            "at": "2026-11-23T00:25:40Z",
            "note": "final: filing done"
          },
          "detail": "8 of 8 units filed as sub-issues; each unit's board appears when its run starts.",
          "units": {
            "done": 8,
            "total": 8
          }
        }
      ]
    },
    "next": "java-floor",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "waits": [
      {
        "step": "interview",
        "since": "2026-11-22T02:47:08Z",
        "ended": "2026-11-22T03:04:14Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-11-22T04:22:01Z",
        "ended": "2026-11-22T22:49:01Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-11-23T00:18:04Z",
        "ended": "2026-11-23T00:21:39Z",
        "by": "halted"
      }
    ],
    "architecture": null,
    "asked": [
      {
        "step": "architecture",
        "text": "Is the amended architecture approved?",
        "options": [
          "As proposed.",
          "With changes.",
          "Reconsidered."
        ],
        "answer": null,
        "asked": "2026-11-22T04:22:01Z",
        "answered": "2026-11-22T22:49:01Z"
      },
      {
        "step": "architecture",
        "text": "Are the eight remaining units approved as the sub-issues of #7, six of them existing issues linked and two filed new?",
        "options": [
          "As listed.",
          "With changes."
        ],
        "answer": null,
        "asked": "2026-11-22T04:22:01Z",
        "answered": "2026-11-22T22:49:01Z"
      },
      {
        "step": "architecture",
        "text": "How do this issue's planning documents reach master?",
        "options": [
          "On the integration branch, reaching master with the release landing; the sub-issues are filed and linked without a documents landing first.",
          "On a documents-only branch cut from master, reconciled with the integration branch at the release landing."
        ],
        "answer": null,
        "asked": "2026-11-22T04:22:01Z",
        "answered": "2026-11-22T22:49:01Z"
      },
      {
        "step": "architecture",
        "text": "When the existing issues are linked, are any of them amended?",
        "options": [
          "A comment on #25 saying the unit also brings the Dokka javadoc jar and the rehearsal repository.",
          "#23 retitled, since its floor lands on the integration branch rather than straight on master."
        ],
        "answer": null,
        "asked": "2026-11-22T04:22:01Z",
        "answered": "2026-11-22T22:49:01Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-11-22T23:02:50Z",
          "finished": "2026-11-22T23:04:31Z",
          "report": "The architecture and impact.md are confirmed final; one sentence of impact.md on the Dokka task was reworded to agree with the architecture, which keeps that task out of check."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-11-22T23:06:07Z",
          "finished": "2026-11-23T00:09:59Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-11-23T00:09:59Z",
          "finished": "2026-11-23T00:13:01Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-11-22",
      "ref": "research/README.md#verification-results",
      "note": "Questions 11 to 13, asked for the amendment: the published shape after the module split, the build's convention plugins and version catalog, and the Java floor of the JVM target; their 58 outside claims re-checked at their sources, all holding. Questions 1 to 10 were verified on 2026-10-18."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-11-22",
      "ref": "architecture.md#11-decomposition",
      "note": "The amended architecture, with the eight remaining units in landing order; the seven built units are its baseline."
    },
    {
      "column": "verdict",
      "label": "Architecture final",
      "date": "2026-11-22",
      "ref": "architecture.md",
      "note": "Each of the eight units' verdicts, with the consequences of the amended design in `impact.md`."
    }
  ],
  "trail": [
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (The answers to seven questions about the rest of 3.0.0, and a decision on the changes recommended for the architecture.)"
    },
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Research started: `published-shape-after-the-split`, `build-logic-and-version-catalog`, `java-floor-on-a-multiplatform-jvm-target`"
    },
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Research returned: `published-shape-after-the-split`",
      "ref": "research/published-shape-after-the-split.md"
    },
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Research returned: `java-floor-on-a-multiplatform-jvm-target`",
      "ref": "research/java-floor-on-a-multiplatform-jvm-target.md"
    },
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Research returned: `build-logic-and-version-catalog`",
      "ref": "research/build-logic-and-version-catalog.md"
    },
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Verification started: 3 findings"
    },
    {
      "date": "2026-11-22",
      "column": "gap",
      "label": "Research verified; the architecture next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-11-22",
      "column": "considered",
      "label": "Architecture stage: check/accept · write: done — The amended design keeps the seven built units as the baseline and adds a version catalog, convention plugins, a Java floor guarded in check, and three published modules (a multiplatform core, a desktop module and a source-less GeneralTools umbrella), with eight units left to land, the review of the built units and the release last."
    },
    {
      "date": "2026-11-22",
      "column": "considered",
      "label": "Architecture stage: report · check/accept: accepted — The design was accepted after four corrections made in place: the test-set wording, a release-set wiring that cannot form a task cycle, an unsupported claim about other libraries removed, and the record of the built units reconciled by the release unit rather than the review."
    },
    {
      "date": "2026-11-22",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (Sign-off of the amended architecture and its eight remaining units, and the four rule changes the design depends on.)"
    },
    {
      "date": "2026-11-22",
      "column": "considered",
      "label": "Resumed at the architecture"
    },
    {
      "date": "2026-11-22",
      "column": "considered",
      "label": "Architecture signed off",
      "ref": "architecture.md"
    },
    {
      "date": "2026-11-22",
      "column": "verdict",
      "label": "Architecture final, with its units",
      "ref": "architecture.md"
    },
    {
      "date": "2026-11-22",
      "column": "verdict",
      "label": "Planning branch `feat/issue-7-kotlin-multiplatform` confirmed"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "Document: 1 of 3 tasks done"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (The grant at the team's console that lets the sub-issues be filed and linked before any landing, and lets the units branch from and land into the integration branch.)"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Resumed at the Document step"
    },
    {
      "date": "2026-11-23",
      "column": "considered",
      "label": "1 of 8 units filed as sub-issues"
    },
    {
      "date": "2026-11-23",
      "column": "considered",
      "label": "2 of 8 units filed as sub-issues"
    },
    {
      "date": "2026-11-23",
      "column": "considered",
      "label": "3 of 8 units filed as sub-issues"
    },
    {
      "date": "2026-11-23",
      "column": "considered",
      "label": "4 of 8 units filed as sub-issues"
    },
    {
      "date": "2026-11-23",
      "column": "considered",
      "label": "5 of 8 units filed as sub-issues"
    },
    {
      "date": "2026-11-23",
      "column": "considered",
      "label": "6 of 8 units filed as sub-issues"
    },
    {
      "date": "2026-11-23",
      "column": "considered",
      "label": "7 of 8 units filed as sub-issues"
    },
    {
      "date": "2026-11-23",
      "column": "considered",
      "label": "8 of 8 units filed as sub-issues"
    },
    {
      "date": "2026-11-23",
      "column": "considered",
      "label": "8 of 8 units filed as sub-issues; filing done"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "#26 started"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "#26 complete: the review approved"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "#26 landed"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "#20 started"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "#20 complete: the review approved"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "#20 landed"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "#24 started"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "#24 landed"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "#25 started"
    }
  ],
  "rows": [
    {
      "id": "kotlin-logging-version",
      "group": "Remaining units",
      "name": "kotlin-logging 8.0.7",
      "system": "failure-and-logging-seam",
      "where": "build.gradle.kts",
      "unit": {
        "n": 1,
        "slug": "kotlin-logging-version",
        "blockedBy": [],
        "issue": 26,
        "board": "26-kotlin-logging-version/dashboard.html",
        "folder": "26-kotlin-logging-version/",
        "dates": {
          "created": "2026-11-21",
          "landed": "2026-12-04"
        },
        "tests": {
          "base": "36713b5",
          "updated": "2026-12-04T04:52:25Z",
          "added": [],
          "amended": [],
          "relevant": [
            {
              "class": "com.spartanlabs.testing.component.generaltools.AsUrlTest",
              "testSet": "component",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/component/generaltools/AsUrlTest.kt",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.generaltools.ColorTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/generaltools/ColorTest.kt",
              "tests": 228,
              "result": {
                "state": "passed",
                "passed": 228,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 76 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.generaltools.FailureTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/generaltools/FailureTest.kt",
              "tests": 33,
              "rows": [
                "kotlin-logging-dependency"
              ],
              "result": {
                "state": "passed",
                "passed": 33,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.generaltools.LoggerTimeTest",
              "testSet": "component",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/component/generaltools/LoggerTimeTest.kt",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.generaltools.MiscTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/generaltools/MiscTest.kt",
              "tests": 48,
              "result": {
                "state": "passed",
                "passed": 48,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 16 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxAccessorContractTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/AxisAlignedBoxAccessorContractTest.kt",
              "tests": 12,
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 4 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxContainsTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/AxisAlignedBoxContainsTest.kt",
              "tests": 21,
              "result": {
                "state": "passed",
                "passed": 21,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 7 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/AxisAlignedBoxTest.kt",
              "tests": 18,
              "result": {
                "state": "passed",
                "passed": 18,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 6 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.BoxFailureMessagesTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/BoxFailureMessagesTest.kt",
              "tests": 15,
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 5 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.BoxIntersectionAgreementTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/BoxIntersectionAgreementTest.kt",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 2 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.BoxPrimitiveReadsTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/BoxPrimitiveReadsTest.kt",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 3 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.CenteredBoxTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/CenteredBoxTest.kt",
              "tests": 24,
              "result": {
                "state": "passed",
                "passed": 24,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 8 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.CompoundAssignmentWithoutArithmeticImportTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/CompoundAssignmentWithoutArithmeticImportTest.kt",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 2 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.ImmutableRectangleTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/ImmutableRectangleTest.kt",
              "tests": 54,
              "result": {
                "state": "passed",
                "passed": 54,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 18 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.PointTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/PointTest.kt",
              "tests": 54,
              "result": {
                "state": "passed",
                "passed": 54,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 18 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.PointUnaryMinusTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/PointUnaryMinusTest.kt",
              "tests": 18,
              "result": {
                "state": "passed",
                "passed": 18,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 6 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.PointVectorOpsTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/PointVectorOpsTest.kt",
              "tests": 33,
              "result": {
                "state": "passed",
                "passed": 33,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.RayBoxIntersectionTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/RayBoxIntersectionTest.kt",
              "tests": 33,
              "result": {
                "state": "passed",
                "passed": 33,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.RayTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/RayTest.kt",
              "tests": 15,
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 5 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.RectangleTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/RectangleTest.kt",
              "tests": 36,
              "result": {
                "state": "passed",
                "passed": 36,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 12 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.SegmentBoxIntersectionTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/SegmentBoxIntersectionTest.kt",
              "tests": 27,
              "result": {
                "state": "passed",
                "passed": 27,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 9 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.SegmentSegmentIntersectionTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/SegmentSegmentIntersectionTest.kt",
              "tests": 33,
              "result": {
                "state": "passed",
                "passed": 33,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.SegmentTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/SegmentTest.kt",
              "tests": 18,
              "result": {
                "state": "passed",
                "passed": 18,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 6 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDestructuringTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesDestructuringTest.kt",
              "tests": 12,
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 4 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivAssignTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesDivAssignTest.kt",
              "tests": 15,
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 5 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivideByTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesDivideByTest.kt",
              "tests": 33,
              "result": {
                "state": "passed",
                "passed": 33,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.TwoDoublesEqualityTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesEqualityTest.kt",
              "tests": 45,
              "result": {
                "state": "passed",
                "passed": 45,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 15 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.TwoDoublesHashCodeTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesHashCodeTest.kt",
              "tests": 18,
              "result": {
                "state": "passed",
                "passed": 18,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 6 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.TwoDoublesSubclassTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesSubclassTest.kt",
              "tests": 24,
              "result": {
                "state": "passed",
                "passed": 24,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 8 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.TwoDoublesTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesTest.kt",
              "tests": 21,
              "result": {
                "state": "passed",
                "passed": 21,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 7 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.arithmetic.DimensionsArithmeticTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/arithmetic/DimensionsArithmeticTest.kt",
              "tests": 48,
              "result": {
                "state": "passed",
                "passed": 48,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 16 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.component.geometry.arithmetic.PointArithmeticTest",
              "testSet": "component",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/arithmetic/PointArithmeticTest.kt",
              "tests": 51,
              "result": {
                "state": "passed",
                "passed": 51,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 17 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.deterministic.generaltools.CapitalizeEveryWordLocaleTest",
              "testSet": "deterministic",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/deterministic/generaltools/CapitalizeEveryWordLocaleTest.kt",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.deterministic.generaltools.ColorHexEncodingTest",
              "testSet": "deterministic",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/deterministic/generaltools/ColorHexEncodingTest.kt",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 2 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.deterministic.generaltools.ColorTransformRangeTest",
              "testSet": "deterministic",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/deterministic/generaltools/ColorTransformRangeTest.kt",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 1 test on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.deterministic.geometry.BoxAccessorTableTest",
              "testSet": "deterministic",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/deterministic/geometry/BoxAccessorTableTest.kt",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 3 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.deterministic.geometry.ComponentEqualityTest",
              "testSet": "deterministic",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/deterministic/geometry/ComponentEqualityTest.kt",
              "tests": 15,
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 5 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.e2e.geometry.BoxHandOutTest",
              "testSet": "e2e",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/e2e/geometry/BoxHandOutTest.kt",
              "tests": 12,
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 4 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.e2e.geometry.TwoDoublesConsumerJourneyTest",
              "testSet": "e2e",
              "path": "src/commonTest/kotlin/com/spartanlabs/testing/e2e/geometry/TwoDoublesConsumerJourneyTest.kt",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z",
                "note": "Ran on the JVM, JS and Wasm targets, 3 tests on each."
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.generaltools.EvaluateListLoggingTest",
              "testSet": "integration",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/EvaluateListLoggingTest.kt",
              "tests": 2,
              "rows": [
                "kotlin-logging-dependency"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.generaltools.ReadTest",
              "testSet": "integration",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/ReadTest.kt",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.generaltools.UserActionsTest",
              "testSet": "integration",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsTest.kt",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.geometry.FailureSitesLoggingTest",
              "testSet": "integration",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/geometry/FailureSitesLoggingTest.kt",
              "tests": 13,
              "rows": [
                "kotlin-logging-dependency"
              ],
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.geometry.TwoDoublesDivisionLoggingTest",
              "testSet": "integration",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/geometry/TwoDoublesDivisionLoggingTest.kt",
              "tests": 7,
              "rows": [
                "kotlin-logging-dependency"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.geometry.arithmetic.ArithmeticDivisionLoggingTest",
              "testSet": "integration",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/geometry/arithmetic/ArithmeticDivisionLoggingTest.kt",
              "tests": 4,
              "rows": [
                "kotlin-logging-dependency"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.nonfunctional.geometry.TwoDoublesEqualsAllocationTest",
              "testSet": "nonfunctional",
              "path": "src/jvmTest/kotlin/com/spartanlabs/testing/nonfunctional/geometry/TwoDoublesEqualsAllocationTest.kt",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-04T04:52:25Z"
              }
            }
          ],
          "rowNames": {
            "kotlin-logging-dependency": "The kotlin-logging dependency"
          }
        },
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
        "landing": {
          "pr": 33,
          "merge": "b8d27582839986853d1d442470fa07ce7a7accae"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The library depends on kotlin-logging 8.0.4, not 8.0.7, the latest release and the organization's one version (#26). The README's Logging section names 8.0.4, and the repository has no `CHANGELOG.md` for the remaining units to record their changes in.",
        "evidence": [
          "`build.gradle.kts:74` — `implementation(\"io.github.oshai:kotlin-logging:8.0.4\")`",
          "`architecture.md` §3.4 — 8.0.7 is the latest release and requires kotlin-stdlib 2.1.21, as 8.0.4 does",
          "`CHANGELOG.md` — absent at the baseline"
        ],
        "source": "architecture.md",
        "link": "architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "first-unit",
          "name": "Move to 8.0.7 as the first unit, a runtime-only dependency as before",
          "verdict": "accepted",
          "why": "Everything after it then logs through, and is compared against, the version that ships; the publication comparison shows only the kotlin-logging version changing.",
          "source": "architecture.md §11.2",
          "link": "architecture.md#112-remaining-units-and-landing-order"
        },
        {
          "id": "own-logging",
          "name": "Per-platform `expect`/`actual` logging or an in-house reporter instead of kotlin-logging",
          "verdict": "declined",
          "why": "More code per platform, and the JVM side would have to re-implement the slf4j bridge so consumers' backends keep working.",
          "wins": "If kotlin-logging's startup line or maintenance became unacceptable.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "kotlin-logging moves from 8.0.4 to 8.0.7, the one version the library depends on, and stays an `implementation` dependency.",
            "ref": "architecture.md#s3-failure-and-logging-seam",
            "excerpt": {
              "ref": "architecture.md#s3-failure-and-logging-seam",
              "heading": "S3. Failure and logging seam",
              "paragraph": "Responsibility: give every file one logging API, and report every expected failure the same way - one WARN line on the file's own logger and a `Result.failure(IllegalArgumentException)` carrying the same message. · Placement: the helper is in the core module's `commonMain`, package `com.spartanlabs.generaltools`, in a file of `internal` declarations (`Failure.kt`; its facade has no public member and is not dumped). The logger convention applies to every Kotlin source file of every module. · Owns: · `internal fun <T> KLogger.failure(message: String, detail: (() -> Any?)? = null): Result<T>`; · …",
              "hash": "0a2f79721215"
            }
          },
          {
            "text": "The unit creates `CHANGELOG.md` in the Keep a Changelog layout, with an `[Unreleased]` section that each later landing adds to.",
            "ref": "architecture.md#81-this-repository",
            "excerpt": {
              "ref": "architecture.md#81-this-repository",
              "heading": "8.1 This repository",
              "paragraph": "Build files. The one root script becomes a catalog (S11), a `build-logic` build (S12), a root aggregator script, and one script per module that holds only what is the module's own. `gradle.properties` gains the group, the one version and Dokka's plugin mode. `settings.gradle.kts` includes `build-logic` and the three modules, gives the root project its own name, and loses the toolchain resolver. The Gradle wrapper is untouched. · CI (`.github/workflows/Build.yml`). No change. `./gradlew build` already means `check` on every project, so it runs each module's tests, `checkKotlinAbi`, …",
              "hash": "a2260274536c"
            }
          },
          {
            "text": "Its proof is a publication comparison in which only the kotlin-logging version differs and both API dumps stay unchanged.",
            "ref": "architecture.md#112-remaining-units-and-landing-order",
            "excerpt": {
              "ref": "architecture.md#112-remaining-units-and-landing-order",
              "heading": "11.2 Remaining units and landing order",
              "paragraph": "Eight units remain. Each is a sub-issue of #7, branches from the integration branch and lands into it through its own pull request (A13), and is planned in its own folder, `docs/plans/7-kotlin-multiplatform/<number>-<slug>/`. Six map to an existing issue; the review and the release need an issue each before they are planned.",
              "hash": "84ef95ae1d23"
            }
          }
        ],
        "defense": "A dependency bump with no source change, landed first so that every later unit logs through, and is compared against, the version that ships. The `CHANGELOG.md` it creates collects every later landing's entry under `[Unreleased]`.",
        "risks": [
          "kotlin-logging 8 prints one startup line per process unless `-Dkotlin-logging.logStartupMessage=false` is set; the migration notes say so"
        ],
        "source": "architecture.md §11.2, unit 1",
        "link": "architecture.md#112-remaining-units-and-landing-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#26 landed through PR #33 as b8d2758: kotlin-logging is 8.0.7, still an exact `implementation` dependency of `commonMain`; the README's Logging section names 8.0.7, and `CHANGELOG.md` starts with its `[Unreleased]` section and this change's entry. Built as planned, with no deviation; its own board holds the detail."
      }
    },
    {
      "id": "jvm-logging",
      "group": "Remaining units",
      "name": "kotlin-logging in the JVM sources",
      "system": "failure-and-logging-seam",
      "where": "src/jvmMain/kotlin/generaltools/",
      "unit": {
        "n": 2,
        "slug": "jvm-logging",
        "blockedBy": [
          26
        ],
        "issue": 20,
        "dates": {
          "created": "2026-11-11",
          "landed": "2026-12-05"
        },
        "board": "20-jvm-logging/dashboard.html",
        "folder": "20-jvm-logging/",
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
          },
          "rowNames": {
            "misc-jvm-logger": "The logger of `MiscJvm.kt`",
            "user-actions-logger": "The logger of `UserActions.kt`",
            "log-capture-tests": "Log-capture tests of the JVM helpers"
          }
        },
        "dump": {
          "merge": "391938e",
          "dumps": 1,
          "changed": false,
          "lines": [
            337,
            337
          ],
          "classes": [
            25,
            25
          ],
          "members": [
            262,
            262
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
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
        "landing": {
          "pr": 37,
          "merge": "391938eb2c5ce0a01d69e886d5b3dc0cd0ab0da2"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "Two JVM files still obtain their logger from slf4j while the common code logs through kotlin-logging, so the library has two logging APIs (#20). Nothing pins their logger names, levels and texts, which the module split will move unchanged.",
        "evidence": [
          "`src/jvmMain/kotlin/generaltools/MiscJvm.kt:18` — `LoggerFactory.getLogger(\"com.spartanlabs.generaltools.Misc\")`",
          "`src/jvmMain/kotlin/generaltools/UserActions.kt:17` — `LoggerFactory.getLogger(\"com.spartanlabs.generaltools.UserActions\")`, used at ten sites"
        ],
        "source": "architecture.md",
        "link": "architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "same-names-lazy",
          "name": "kotlin-logging loggers of the same names, each call in the lazy form with the same level and text, pinned by log-capture tests",
          "verdict": "accepted",
          "why": "One logging API in every file; consumers' logback rules keep matching the 2.x names, and the tests fix what the split must not change.",
          "source": "architecture.md S3",
          "link": "architecture.md#s3-failure-and-logging-seam"
        },
        {
          "id": "slf4j-direct",
          "name": "slf4j called directly in the JVM-only files",
          "verdict": "declined",
          "why": "Two logging APIs in one library, and a function that later moves into common code would need its logging rewritten.",
          "wins": "If the JVM files could never move and kotlin-logging were not already a dependency of both modules.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`MiscJvm.kt` and `UserActions.kt` log through kotlin-logging loggers with their 2.x names, levels and message texts, in lazy form.",
            "ref": "architecture.md#s3-failure-and-logging-seam",
            "excerpt": {
              "ref": "architecture.md#s3-failure-and-logging-seam",
              "heading": "S3. Failure and logging seam",
              "paragraph": "Responsibility: give every file one logging API, and report every expected failure the same way - one WARN line on the file's own logger and a `Result.failure(IllegalArgumentException)` carrying the same message. · Placement: the helper is in the core module's `commonMain`, package `com.spartanlabs.generaltools`, in a file of `internal` declarations (`Failure.kt`; its facade has no public member and is not dumped). The logger convention applies to every Kotlin source file of every module. · Owns: · `internal fun <T> KLogger.failure(message: String, detail: (() -> Any?)? = null): Result<T>`; · …",
              "hash": "0a2f79721215"
            }
          },
          {
            "text": "`Logger.time` keeps its slf4j receiver, the public JVM contract.",
            "ref": "architecture.md#s8-misc-helpers",
            "excerpt": {
              "ref": "architecture.md#s8-misc-helpers",
              "heading": "S8. Misc helpers",
              "paragraph": "Responsibility: the small general helpers, split by what they need from the platform. · Placement: the core module: `Misc.kt` (common) and `MiscJvm.kt` (JVM source set), both starting with `@file:JvmMultifileClass` and `@file:JvmName(\"MiscKt\")` (explicit `kotlin.jvm` imports), so every function stays on the facade `MiscKt`: · common: `capitalizeEveryWord`, `evaluateList(list: Iterable<T>, validator: (T) -> Boolean)`, `profile`, `onException` (public `inline`), `forEveryIndexed`, `forEvery`, `trimIfLongerThan`; · JVM: `String.asURL()`, `read(textFile)`, `Logger.time(...)`. · Owns: the …",
              "hash": "27f79dfdb605"
            }
          },
          {
            "text": "New log-capture tests pin the logger name, level and text of `asURL`, `read` and the `UserActions` functions that run headless.",
            "ref": "architecture.md#s10-test-suite",
            "excerpt": {
              "ref": "architecture.md#s10-test-suite",
              "heading": "S10. Test suite",
              "paragraph": "Responsibility: prove each system's behaviour on every target it ships on, organised by test set. · Placement: every class is in `com.spartanlabs.testing.<set>.<package>`, one class per file. · Core module: `commonTest` holds the pure tests, which run on all three targets; `jvmTest` holds the tests of `asURL`, `read` and `Logger.time`, the log-capture tests that pin logger names, levels and messages at the logback backend, and the allocation test. · Desktop module (after `module-split`): its `test` source set holds `UserActionsTest` and the log-capture test of `UserActions`. · Each module's …",
              "hash": "1f7add5e702d"
            }
          }
        ],
        "defense": "A source change in two JVM files, made where they stand so that the module split later moves them unchanged. What a consumer's logging backend sees, the logger names, levels and texts, stays as in 2.x, and the JVM dump does not change.",
        "tests": [
          "`jvmTest`: log-capture tests of `asURL`, `read` and the `UserActions` functions that run headless, read at the logback backend"
        ],
        "source": "architecture.md §11.2, unit 2",
        "link": "architecture.md#112-remaining-units-and-landing-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#20 landed through PR #37 as 391938e, into the integration branch `feat/issue-7-kotlin-multiplatform`: `MiscJvm.kt` and `UserActions.kt` log through private kotlin-logging loggers under their 2.x names, their thirteen calls lambda calls of the same level and text, and `Logger.time` keeps its slf4j receiver; the nine public functions that log carry KDoc saying what they log, at which level and before which operation. Fourteen log-capture tests pin ten of the calls at the logback backend, both API dumps are unchanged, and the publication differs only in the JVM jar's and sources jar's size and digests. The README's Logging section and a `CHANGELOG.md` entry under `[Unreleased]` say so; its own board holds the detail."
      }
    },
    {
      "id": "version-catalog",
      "group": "Remaining units",
      "name": "Version catalog",
      "system": "version-catalog",
      "where": "gradle/libs.versions.toml",
      "unit": {
        "n": 3,
        "slug": "version-catalog",
        "blockedBy": [
          26
        ],
        "issue": 24,
        "dates": {
          "created": "2026-11-21",
          "landed": "2026-12-05"
        },
        "board": "24-version-catalog/dashboard.html",
        "folder": "24-version-catalog/",
        "landing": {
          "pr": 38,
          "merge": "1f95fd8d72ad155a486f9f5b1ceaf541c913674f"
        },
        "dump": {
          "merge": "1f95fd8",
          "dumps": 1,
          "changed": false,
          "lines": [
            337,
            337
          ],
          "classes": [
            25,
            25
          ],
          "members": [
            262,
            262
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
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
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "Every plugin and dependency version is a literal in the build script, and there is no version catalog (#24). `gradle/` holds only the wrapper.",
        "evidence": [
          "`build.gradle.kts:16-17` — the Kotlin and publishing plugins, each with a literal version",
          "`build.gradle.kts:67-91` — the dependencies by source set, each with a literal version",
          "`gradle/` — the wrapper only"
        ],
        "source": "architecture.md",
        "link": "architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "catalog-no-value-change",
          "name": "`gradle/libs.versions.toml` holding every dependency and plugin version, read by the build, with no value changed",
          "verdict": "accepted",
          "why": "Each version exists once, and the publication files stay byte-identical, so the unit proves itself by comparison; the convention plugins that follow read it.",
          "source": "architecture.md S11",
          "link": "architecture.md#s11-version-catalog"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`gradle/libs.versions.toml` holds the version of every dependency and plugin, and the build reads every version from it.",
            "ref": "architecture.md#s11-version-catalog",
            "excerpt": {
              "ref": "architecture.md#s11-version-catalog",
              "heading": "S11. Version catalog",
              "paragraph": "Responsibility: hold the version of every dependency and every plugin once. · Placement: `gradle/libs.versions.toml` (`version-catalog`). · Owns: the versions: Kotlin 2.4.21; the Kotlin floor 2.2.0, which is both the language and API pin and the published `kotlin-stdlib` requirement; Dokka 2.3.0; vanniktech 0.37.0; kotlin-logging 8.0.7; slf4j 2.0.16; logback 1.5.13; commons-io 2.4. It owns the library entries and the plugin aliases built from them. · Read by: module and root scripts through the generated `libs` accessors; the convention plugins through the catalog's string API behind one …",
              "hash": "1d80d83917fc"
            }
          },
          {
            "text": "No version value changes, so every generated POM and module file stays byte-identical.",
            "ref": "architecture.md#112-remaining-units-and-landing-order",
            "excerpt": {
              "ref": "architecture.md#112-remaining-units-and-landing-order",
              "heading": "11.2 Remaining units and landing order",
              "paragraph": "Eight units remain. Each is a sub-issue of #7, branches from the integration branch and lands into it through its own pull request (A13), and is planned in its own folder, `docs/plans/7-kotlin-multiplatform/<number>-<slug>/`. Six map to an existing issue; the review and the release need an issue each before they are planned.",
              "hash": "84ef95ae1d23"
            }
          }
        ],
        "defense": "Build-only, with no value changed: its proof is that every generated POM and module file stays byte-identical and both API dumps are unchanged. It comes before the convention plugins, which read it.",
        "source": "architecture.md §11.2, unit 3",
        "link": "architecture.md#112-remaining-units-and-landing-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#24 landed through PR #38 as 1f95fd8, into the integration branch `feat/issue-7-kotlin-multiplatform`: the version of every dependency and plugin that `build.gradle.kts` declares lives in `gradle/libs.versions.toml`, seven versions, five library entries and two plugin aliases, with no value changing; the toolchain resolver's plugin version stays in `settings.gradle.kts`, because a settings file cannot use a catalog's plugins. The resolved graph, the eight publication files and both API dumps are unchanged, and the README's Build & test section and a `CHANGELOG.md` entry under `[Unreleased]` say so; its own board holds the detail."
      }
    },
    {
      "id": "convention-plugins",
      "group": "Remaining units",
      "name": "Convention plugins and Dokka javadoc jars",
      "system": "build-logic",
      "where": "build-logic/ (included build)",
      "unit": {
        "n": 4,
        "slug": "convention-plugins",
        "blockedBy": [
          24
        ],
        "issue": 25,
        "dates": {
          "created": "2026-11-21",
          "landed": null
        },
        "board": "25-convention-plugins/dashboard.html",
        "folder": "25-convention-plugins/",
        "live": {
          "step": "document",
          "since": "2026-12-06T19:04:26Z",
          "updated": "2026-12-06T20:17:01Z",
          "detail": "Document: 7 of 7 tasks done; every task done.",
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
          "waitingOn": null,
          "resume": null,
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
              "note": "6 findings (6 minor; 6 test), none in the code. The code matches the revised plan, and the first review's gaps are closed; six small gaps are left. The rehearsal tests reach child projects only, not the root project the build applies the convention to; no test pins the test classes to their sets' packages; the seven set names are kept in more than one list; and the plan's test plan does not name the pre-commit check, does not record the configuration cache on the API-reference tasks, and does not list the test-set selection among its manual proofs. They are fixed on the spot, with no further review."
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-25-convention-plugins",
          "event": {
            "name": "document",
            "at": "2026-12-06T20:17:01Z",
            "note": "7 of 7 tasks done"
          },
          "asked": [
            {
              "step": "plan",
              "text": "Once the -PtestLevel parser is a plain function in build-logic, does it get tests of its own, and does ./gradlew build run them?",
              "options": [
                "No tests: the parser is proven only by one-off -PtestLevel runs.",
                "A test class in the deterministic set, run by hand with ./gradlew :build-logic:test; ./gradlew build and CI stay as they are.",
                "The same test class, and the module's check depends on build-logic's test, so ./gradlew build and CI run it."
              ],
              "answer": null,
              "asked": "2026-12-05T14:59:44Z",
              "answered": "2026-12-05T16:51:36Z"
            },
            {
              "step": "plan",
              "text": "What does the rehearsal file repository hold between runs?",
              "options": [
                "It accumulates, reset only by ./gradlew clean, so the documented rehearsal command starts with clean.",
                "The build empties it at the start of every invocation that publishes to it.",
                "It keeps each version side by side."
              ],
              "answer": null,
              "asked": "2026-12-05T14:59:44Z",
              "answered": "2026-12-05T16:51:36Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "qa",
            "pass": 1,
            "since": "2026-12-06T17:26:17Z"
          },
          "stages": [
            {
              "id": "conventions",
              "name": "The conventions",
              "state": "done",
              "rows": [
                "build-logic-build",
                "publishing-convention",
                "multiplatform-library-convention",
                "test-set-convention",
                "catalog-in-conventions",
                "group-and-version",
                "readme-build-test",
                "changelog"
              ],
              "brief": "The shared build configuration lives in convention plugins in an included build, and the library applies them",
              "kind": "work",
              "steps": [
                {
                  "id": "before-state",
                  "name": "Take the before-state",
                  "state": "done",
                  "finished": "2026-12-06T16:56:19Z"
                },
                {
                  "id": "catalog",
                  "name": "Add the JUnit entries and the catalog's header",
                  "state": "done",
                  "finished": "2026-12-06T16:56:37Z"
                },
                {
                  "id": "build-logic",
                  "name": "Add the included build, its constants, helper, parser and tests",
                  "state": "done",
                  "finished": "2026-12-06T16:57:10Z"
                },
                {
                  "id": "plugins",
                  "name": "Write the three conventions",
                  "state": "done",
                  "finished": "2026-12-06T16:57:40Z"
                },
                {
                  "id": "module",
                  "name": "Move the module onto them",
                  "state": "done",
                  "finished": "2026-12-06T16:58:19Z"
                },
                {
                  "id": "documents",
                  "name": "Update the README and the CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-06T16:58:47Z"
                }
              ],
              "started": "2026-12-06T16:54:57Z",
              "finished": "2026-12-06T16:58:52Z",
              "report": "The before-state is taken (the literal scan shows the project version and the toolchain resolver's; build-logic does not exist yet; the failure text, the resolved graph and the eight publication files are saved). The catalog gains the JUnit entries and its header names its three readers. The included build build-logic holds GeneralToolsBuild (the Java floor), the catalog helper, parseTestLevels and its deterministic-set test class, and the three conventions generaltools.published-library, generaltools.kotlin-multiplatform-library and generaltools.test-sets. The module script applies the multiplatform convention and keeps only its own dependencies, coordinates and POM name and description; the group and the version are in gradle.properties; settings.gradle.kts includes build-logic. The README and the CHANGELOG are updated. The build configures. No deviation from the plan."
            },
            {
              "id": "conventions-check",
              "name": "Conventions proof",
              "state": "done",
              "rows": [
                "publication-comparison"
              ],
              "brief": "The published files, the resolved dependencies and the API dumps are unchanged, and the tests and the test-set selection behave as before",
              "kind": "check",
              "steps": [
                {
                  "id": "literals",
                  "name": "Scan for version literals",
                  "state": "done",
                  "finished": "2026-12-06T16:59:04Z"
                },
                {
                  "id": "parser-tests",
                  "name": "Run the parser tests and probe them",
                  "state": "done",
                  "finished": "2026-12-06T16:59:28Z"
                },
                {
                  "id": "dependency-graph",
                  "name": "Compare the resolved graph",
                  "state": "done",
                  "finished": "2026-12-06T16:59:38Z"
                },
                {
                  "id": "published-files",
                  "name": "Compare the generated publication files",
                  "state": "done",
                  "finished": "2026-12-06T16:59:56Z"
                },
                {
                  "id": "api-dumps",
                  "name": "Check the API dumps",
                  "state": "done",
                  "finished": "2026-12-06T17:00:07Z"
                },
                {
                  "id": "full-build",
                  "name": "Run the build and count the tests",
                  "state": "done",
                  "finished": "2026-12-06T17:00:26Z"
                },
                {
                  "id": "selection",
                  "name": "Select test sets",
                  "state": "done",
                  "finished": "2026-12-06T17:00:39Z"
                },
                {
                  "id": "unknown-set",
                  "name": "Check the failure text",
                  "state": "done",
                  "finished": "2026-12-06T17:00:49Z"
                },
                {
                  "id": "task-graph",
                  "name": "Read the task graph",
                  "state": "done",
                  "finished": "2026-12-06T17:01:02Z"
                },
                {
                  "id": "wiring-probe",
                  "name": "Probe the check wiring",
                  "state": "done",
                  "finished": "2026-12-06T17:01:15Z"
                },
                {
                  "id": "configuration-cache",
                  "name": "Store and reuse the cache",
                  "state": "done",
                  "finished": "2026-12-06T17:01:28Z"
                },
                {
                  "id": "change-set",
                  "name": "Read the change set",
                  "state": "done",
                  "finished": "2026-12-06T17:01:42Z"
                }
              ],
              "started": "2026-12-06T16:58:52Z",
              "finished": "2026-12-06T17:01:48Z",
              "report": "Passed. The literal scan prints one line, the toolchain resolver's version in settings.gradle.kts. The deterministic-set parser tests run 8 with 0 failures; with .distinct() removed, the three tests that depend on it fail, and the restored parser passes 8 of 8 again. The resolved dependency graph (986 lines) and the eight generated POM and module files of the four publications are byte-identical to the baseline's. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. build succeeds, runs build-logic's tests, and runs 406 JVM, 354 JS and 354 Wasm tests; -PtestLevel=deterministic,e2e prints its selection line once and runs 19, 18 and 18. An unknown set fails with the same text as before. The dry run reaches build-logic's tests with no -PtestLevel and with deterministic, and not with component; a failing parser test fails check. The configuration cache is stored and then reused with no problem reported. The change set is the six edited build and document files and the nine new build-logic files, beside the planning and generated board files; build.gradle.kts is 31 lines.",
              "result": "passed"
            },
            {
              "id": "api-reference",
              "name": "The API reference",
              "state": "done",
              "rows": [
                "build-logic-build",
                "catalog-in-conventions",
                "javadoc-jars",
                "rehearsal-repository",
                "readme-build-test",
                "changelog"
              ],
              "brief": "Each component's javadoc jar holds Dokka's output and a rehearsal repository can hold the signed set",
              "kind": "work",
              "steps": [
                {
                  "id": "dokka-wiring",
                  "name": "Add Dokka and its mode",
                  "state": "done",
                  "finished": "2026-12-06T17:05:25Z"
                },
                {
                  "id": "dokka-run",
                  "name": "Run Dokka under failOnWarning",
                  "state": "done",
                  "finished": "2026-12-06T17:06:22Z"
                },
                {
                  "id": "kdoc-corrections",
                  "name": "Correct the KDoc Dokka reports, if any",
                  "state": "done",
                  "finished": "2026-12-06T17:06:27Z"
                },
                {
                  "id": "before-state",
                  "name": "Take the before-state",
                  "state": "done",
                  "finished": "2026-12-06T17:06:52Z"
                },
                {
                  "id": "javadoc-jars",
                  "name": "Switch the javadoc jars to Dokka",
                  "state": "done",
                  "finished": "2026-12-06T17:06:59Z"
                },
                {
                  "id": "rehearsal",
                  "name": "Define the rehearsal repository",
                  "state": "done",
                  "finished": "2026-12-06T17:07:34Z"
                },
                {
                  "id": "documents",
                  "name": "Update the README and the CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-06T17:07:46Z"
                }
              ],
              "started": "2026-12-06T17:01:48Z",
              "finished": "2026-12-06T17:07:50Z",
              "report": "The catalog gains the dokka version and plugin alias, gradle.properties sets Dokka's V2 mode, build-logic puts the Dokka plugin on the conventions' classpath, and the publishing convention applies Dokka with failOnWarning on every Dokka publication. Dokka's first run passed with no warning and wrote build/dokka/html (185 pages), so no KDoc needed correcting. The before-state, taken with Dokka applied and the javadoc jars still empty, shows the eight publication files unchanged from step 1. The multiplatform convention then names Dokka's publication task as the javadoc jar, the publishing convention defines the signed rehearsal repository under build/rehearsal-repo with one shared cleanup task ahead of every publish to it, and the README and the CHANGELOG are updated. No deviation from the plan."
            },
            {
              "id": "api-reference-check",
              "name": "API reference proof",
              "state": "done",
              "rows": [
                "publication-comparison",
                "javadoc-jars",
                "rehearsal-repository"
              ],
              "brief": "Only the javadoc jars change, they hold Dokka's pages, and the rehearsal repository holds the signed components",
              "kind": "check",
              "steps": [
                {
                  "id": "warning-probe",
                  "name": "Probe failOnWarning",
                  "state": "done",
                  "finished": "2026-12-06T17:08:32Z"
                },
                {
                  "id": "published-files",
                  "name": "Compare the generated publication files",
                  "state": "done",
                  "finished": "2026-12-06T17:08:44Z"
                },
                {
                  "id": "dependency-graph",
                  "name": "Compare the resolved graph",
                  "state": "done",
                  "finished": "2026-12-06T17:08:55Z"
                },
                {
                  "id": "api-dumps",
                  "name": "Check the API dumps",
                  "state": "done",
                  "finished": "2026-12-06T17:09:02Z"
                },
                {
                  "id": "rehearsal-dry-run",
                  "name": "Read the rehearsal task graph",
                  "state": "done",
                  "finished": "2026-12-06T17:09:24Z"
                },
                {
                  "id": "rehearsal",
                  "name": "Publish to the rehearsal repository and read it",
                  "state": "done",
                  "finished": "2026-12-06T17:09:58Z"
                },
                {
                  "id": "javadoc-jars",
                  "name": "Read the javadoc jars",
                  "state": "done",
                  "finished": "2026-12-06T17:10:18Z"
                },
                {
                  "id": "cleanup",
                  "name": "Check that the repository is emptied",
                  "state": "done",
                  "finished": "2026-12-06T17:10:26Z"
                },
                {
                  "id": "full-build",
                  "name": "Run the build",
                  "state": "done",
                  "finished": "2026-12-06T17:10:49Z"
                },
                {
                  "id": "change-set",
                  "name": "Read the change set",
                  "state": "done",
                  "finished": "2026-12-06T17:11:01Z"
                }
              ],
              "started": "2026-12-06T17:07:50Z",
              "finished": "2026-12-06T17:11:05Z",
              "report": "Passed. A throwaway KDoc link to a missing type fails dokkaGeneratePublicationHtml (warningCount=2, both naming the link), and it passes again once the file is removed. The eight generated POM and module files are byte-identical to the before-state taken with Dokka applied and the jars still empty. The resolved graph is unchanged by the switch, and against step 1 it only adds Dokka's 12 configurations. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. The rehearsal's dry run has no MavenCentral task, four publish-to-rehearsal tasks and the cleanup ahead of them all. The signed rehearsal writes exactly GeneralTools, GeneralTools-jvm, GeneralTools-js and GeneralTools-wasm-js, each with its POM, module file, main artifact, sources and javadoc jars, every file signed, and each POM and module file identical to the generated one. The four javadoc jars hold one identical listing of 185 pages, with the index, the three package pages and the pages of Color, Point, Rectangle, TwoDoubles and AxisAlignedBox; the empty jars held none. A second rehearsal empties the repository (a planted file is gone) and writes the four components again. build succeeds with 406 JVM, 354 JS and 354 Wasm tests, runs build-logic's tests, and runs no Dokka task. The change set is the eight edited files and the new Rehearsal.kt beside the planning and generated board files.",
              "result": "passed"
            },
            {
              "id": "build-tests",
              "name": "The build's own tests",
              "state": "done",
              "rows": [
                "test-set-convention",
                "catalog-in-conventions",
                "rehearsal-repository",
                "build-logic-build",
                "readme-build-test",
                "changelog"
              ],
              "brief": "Each test set of the build's own tests has a task of its own that check runs when the set is selected, and the catalog helper, the rehearsal helpers and the rehearsal wiring have tests",
              "steps": [
                {
                  "id": "before-state",
                  "name": "Read the tasks check runs today",
                  "state": "done",
                  "finished": "2026-12-06T18:28:08Z"
                },
                {
                  "id": "mockk",
                  "name": "Add MockK to the catalog and the tests",
                  "state": "done",
                  "finished": "2026-12-06T18:28:27Z"
                },
                {
                  "id": "set-tasks",
                  "name": "Register a test task for each set",
                  "state": "done",
                  "finished": "2026-12-06T18:28:39Z"
                },
                {
                  "id": "binding",
                  "name": "Make check run the selected sets' tasks",
                  "state": "done",
                  "finished": "2026-12-06T18:29:08Z"
                },
                {
                  "id": "catalog-tests",
                  "name": "Test the catalog helper",
                  "state": "done",
                  "finished": "2026-12-06T18:29:29Z"
                },
                {
                  "id": "rehearsal-tests",
                  "name": "Test the rehearsal helpers and wiring",
                  "state": "done",
                  "finished": "2026-12-06T18:30:02Z"
                },
                {
                  "id": "documents",
                  "name": "Update the README and the CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-06T18:30:12Z"
                }
              ],
              "finished": "2026-12-06T18:30:23Z",
              "report": "Before the change, check ran build-logic's test task with no -PtestLevel and with deterministic, and none of build-logic's tests with component. The catalog gains MockK, a test dependency of build-logic alone. build-logic's build script registers a test task for each of the seven sets, componentTest to uatTest, each filtered to its own package and passing when the set is empty. buildLogicTestTasks maps a selection to those tasks (test when none is selected), and the test-set convention makes check depend on each in place of the one dependency on test. New tests: CatalogTest (component set, 6, on MockK mocks), SharedRehearsalCleanupTest (integration set, 4) and RehearsalWiringTest (integration set, 3, both on ProjectBuilder projects), and BuildLogicTestTasksTest (deterministic set, 3); ParseTestLevelsTest keeps its 10. Each set's tests pass by their own task. The README and the CHANGELOG are updated. The as-built record notes one deviation from the plan, the parser test class's ten tests in place of eight."
            },
            {
              "id": "build-tests-check",
              "name": "Build tests proof",
              "state": "done",
              "rows": [
                "publication-comparison",
                "test-set-convention"
              ],
              "brief": "Each set's task runs its own tests, each new test fails when the code it covers breaks, check runs exactly the selected sets, and the build still passes",
              "steps": [
                {
                  "id": "set-runs",
                  "name": "Run each set's tests and count them",
                  "state": "done",
                  "finished": "2026-12-06T18:30:48Z"
                },
                {
                  "id": "probes",
                  "name": "Break each tested helper and read the failure",
                  "state": "done",
                  "finished": "2026-12-06T18:31:35Z"
                },
                {
                  "id": "selection",
                  "name": "Read the tasks check runs for each selection",
                  "state": "done",
                  "finished": "2026-12-06T18:31:58Z"
                },
                {
                  "id": "binding-probe",
                  "name": "Fail one set's test under two selections",
                  "state": "done",
                  "finished": "2026-12-06T18:32:17Z"
                },
                {
                  "id": "configuration-cache",
                  "name": "Store and reuse the cache",
                  "state": "done",
                  "finished": "2026-12-06T18:32:46Z"
                },
                {
                  "id": "full-build",
                  "name": "Run the build and count the tests",
                  "state": "done",
                  "finished": "2026-12-06T18:33:18Z"
                },
                {
                  "id": "change-set",
                  "name": "Read the change set",
                  "state": "done",
                  "finished": "2026-12-06T18:33:30Z"
                }
              ],
              "started": "2026-12-06T18:30:23Z",
              "finished": "2026-12-06T18:33:35Z",
              "report": "Passed. Each set's task runs its own tests: test 26, componentTest 6 (CatalogTest), integrationTest 7 (RehearsalWiringTest, SharedRehearsalCleanupTest), deterministicTest 13 (BuildLogicTestTasksTest, ParseTestLevelsTest), and gatingTest passes with none. Breaking the catalog's miss message fails the 2 missing-entry tests of 6; removing the cleanup's reuse branch fails 4 of 7 integration tests; changing the suffix the wiring picks tasks by fails 1 of 7; each break was reverted and the 26 tests pass again. check runs build-logic's test with no -PtestLevel, and exactly componentTest, integrationTest, deterministicTest, componentTest then integrationTest, or gatingTest for those selections. With a component test broken, check fails on componentTest under the component selection and succeeds under the deterministic one. The configuration cache stores and then reuses the component selection's check with no problem reported. build succeeds with 406 JVM, 354 JS and 354 Wasm tests and build-logic's 26, through its test task alone. The change set is the plan's list."
            }
          ],
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Test the rehearsal helpers on the root project, pin every test class to its set's package, and keep the set names in one list",
                "state": "done",
                "started": "2026-12-06T18:52:17Z",
                "finished": "2026-12-06T19:02:33Z",
                "report": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes."
              },
              {
                "name": "Name the pre-commit check in the test plan, record the configuration cache on the API-reference tasks, and list the test-set selection among the manual proofs",
                "state": "done",
                "started": "2026-12-06T18:52:17Z",
                "finished": "2026-12-06T19:02:33Z",
                "report": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes."
              }
            ]
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-06T19:04:26Z",
                "finished": "2026-12-06T19:12:38Z",
                "report": "The documentation check found eleven points in the build's comments and KDoc to correct, and one, the theme of the API reference, that is left to the issue on Dokka in CI and the site."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-06T19:12:38Z",
                "finished": "2026-12-06T19:24:58Z",
                "report": "The build's KDoc now states each contract without the reasoning behind it, and its comments say what holds. A second review left three wordings, which were corrected. dokkaGeneratePublicationHtml runs with failOnWarning and reports no warnings."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-06T19:24:58Z",
                "report": "The build's KDoc now states each contract without the reasoning behind it, and its comments say what holds. A second review left three wordings, which were corrected. dokkaGeneratePublicationHtml runs with failOnWarning and reports no warnings."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-06T19:24:58Z",
                "finished": "2026-12-06T19:55:45Z",
                "report": "The as-built record lists four departures from the plan: the rehearsal tests on a root project, the test of each test class's set package, one list of the set names, and the build's reworded comments. The consequences record the open follow-ups and four known gaps, and no assumption of the plan failed."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-06T19:55:45Z",
                "finished": "2026-12-06T19:57:16Z",
                "report": "The README and the CHANGELOG already describe the build as it stands: each step wrote its text as the plan words it, under Unreleased."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-06T19:58:04Z",
                "finished": "2026-12-06T20:13:33Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-06T20:13:33Z",
                "finished": "2026-12-06T20:17:01Z"
              }
            ]
          },
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-05T14:41:31Z",
                "endedBy": "sized",
                "to": "plan"
              }
            ],
            "plan": [
              {
                "since": "2026-12-05T14:41:31Z",
                "ended": "2026-12-05T14:59:44Z",
                "endedBy": "halted",
                "to": "plan",
                "event": {
                  "name": "sized",
                  "at": "2026-12-05T14:41:31Z"
                },
                "detail": "Move the build configuration the modules will share into convention plugins in an included build-logic build, with the group and version in gradle.properties, then ship Dokka pages as the javadoc jars and define a file repository for rehearsing the release.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-05T14:41:31Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "current",
                      "started": "2026-12-05T14:41:31Z"
                    },
                    {
                      "id": "write",
                      "state": "todo"
                    },
                    {
                      "id": "check",
                      "state": "todo"
                    },
                    {
                      "id": "consequences",
                      "state": "todo"
                    },
                    {
                      "id": "report",
                      "state": "todo"
                    }
                  ]
                },
                "held": true,
                "asked": [
                  {
                    "text": "Once the -PtestLevel parser is a plain function in build-logic, does it get tests of its own, and does ./gradlew build run them?",
                    "options": [
                      "No tests: the parser is proven only by one-off -PtestLevel runs.",
                      "A test class in the deterministic set, run by hand with ./gradlew :build-logic:test; ./gradlew build and CI stay as they are.",
                      "The same test class, and the module's check depends on build-logic's test, so ./gradlew build and CI run it."
                    ],
                    "answer": null,
                    "asked": "2026-12-05T14:59:44Z",
                    "answered": "2026-12-05T16:51:36Z"
                  },
                  {
                    "text": "What does the rehearsal file repository hold between runs?",
                    "options": [
                      "It accumulates, reset only by ./gradlew clean, so the documented rehearsal command starts with clean.",
                      "The build empties it at the start of every invocation that publishes to it.",
                      "It keeps each version side by side."
                    ],
                    "answer": null,
                    "asked": "2026-12-05T14:59:44Z",
                    "answered": "2026-12-05T16:51:36Z"
                  }
                ]
              },
              {
                "since": "2026-12-05T16:51:36Z",
                "ended": "2026-12-05T16:54:02Z",
                "endedBy": "research-planning",
                "to": "research",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-05T16:51:36Z"
                },
                "detail": "The maintainer answered: the test-set parser gets a deterministic test in build-logic that the module's check runs, so ./gradlew build and CI run it; and the build empties the rehearsal repository at the start of every invocation that publishes to it.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-05T14:41:31Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "current",
                      "started": "2026-12-05T14:41:31Z"
                    },
                    {
                      "id": "write",
                      "state": "todo"
                    },
                    {
                      "id": "check",
                      "state": "todo"
                    },
                    {
                      "id": "consequences",
                      "state": "todo"
                    },
                    {
                      "id": "report",
                      "state": "todo"
                    }
                  ]
                }
              },
              {
                "since": "2026-12-05T17:09:18Z",
                "ended": "2026-12-05T17:18:11Z",
                "endedBy": "halted",
                "to": "plan",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-05T17:11:22Z"
                },
                "detail": "The unit's slice holds against the build as the version catalog left it: the cited blocks of build.gradle.kts moved by a line at most, the catalog names its plugin aliases kotlin-multiplatform and vanniktech-maven-publish, the release-set members wait for the module split, and the README's release step that sets the version in build.gradle.kts becomes this unit's to correct.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-05T14:41:31Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-05T14:41:31Z",
                      "finished": "2026-12-05T17:11:22Z",
                      "report": "The unit's slice holds against the build as the version catalog left it: the cited blocks of build.gradle.kts moved by a line at most, the catalog names its plugin aliases kotlin-multiplatform and vanniktech-maven-publish, the release-set members wait for the module split, and the README's release step that sets the version in build.gradle.kts becomes this unit's to correct."
                    },
                    {
                      "id": "write",
                      "state": "current",
                      "started": "2026-12-05T17:11:22Z"
                    },
                    {
                      "id": "check",
                      "state": "todo"
                    },
                    {
                      "id": "consequences",
                      "state": "todo"
                    },
                    {
                      "id": "report",
                      "state": "todo"
                    }
                  ]
                },
                "held": true
              },
              {
                "since": "2026-12-06T15:47:51Z",
                "ended": "2026-12-06T16:53:49Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-06T16:51:21Z"
                },
                "detail": "The consequences record lists the four javadoc jars as the only published files that change, what the maintainer now runs to build, test and rehearse a release, the adoption verdicts carried out, and the one shared rehearsal cleanup task that the module split keeps for all three modules.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-05T14:41:31Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-05T14:41:31Z",
                      "finished": "2026-12-05T17:11:22Z",
                      "report": "The unit's slice holds against the build as the version catalog left it: the cited blocks of build.gradle.kts moved by a line at most, the catalog names its plugin aliases kotlin-multiplatform and vanniktech-maven-publish, the release-set members wait for the module split, and the README's release step that sets the version in build.gradle.kts becomes this unit's to correct."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-05T17:11:22Z",
                      "finished": "2026-12-06T16:25:11Z",
                      "report": "The draft moves the shared build configuration into three conventions in an included build, with the test-level parser's deterministic tests wired into check, then makes each javadoc jar its Dokka output and adds a signed rehearsal repository, each step proved by an unchanged publication comparison."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-06T16:25:11Z",
                      "finished": "2026-12-06T16:43:49Z",
                      "report": "The check found the rehearsal wiring reading each publish task's repository before the publishing plugin sets it, so the plan now selects those tasks by name, and it also corrected the Dokka probe's source path, the order of both proof stages, when each step is committed and the interfaces with the module split, after which the plan was accepted.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-06T16:43:49Z",
                      "finished": "2026-12-06T16:51:21Z",
                      "report": "The consequences record lists the four javadoc jars as the only published files that change, what the maintainer now runs to build, test and rehearse a release, the adoption verdicts carried out, and the one shared rehearsal cleanup task that the module split keeps for all three modules."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-06T16:51:21Z",
                      "finished": "2026-12-06T16:53:49Z",
                      "report": "The plan moves the shared build configuration into three convention plugins in an included build-logic build, with the test-set parser's tests run by check, then fills the javadoc jars with Dokka's pages and defines a signed rehearsal repository that the build empties first, proving each step by comparing the published files with the step before."
                    }
                  ]
                }
              }
            ],
            "research": [
              {
                "since": "2026-12-05T16:54:02Z",
                "ended": "2026-12-05T17:09:18Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-05T17:06:37Z"
                },
                "detail": "Research: verifying 1 finding.",
                "research": {
                  "phase": "complete",
                  "drafted": 0,
                  "since": {
                    "planning": "2026-12-05T16:54:02Z",
                    "research": "2026-12-05T16:55:38Z",
                    "verification": "2026-12-05T17:06:37Z",
                    "complete": "2026-12-05T17:09:18Z"
                  }
                },
                "questions": [
                  {
                    "question": "build-logic-tests",
                    "rows": [
                      "test-set-convention",
                      "build-logic-build"
                    ],
                    "findings": "research/build-logic-tests.md",
                    "state": "complete",
                    "started": "2026-12-05T16:55:38Z",
                    "returned": "2026-12-05T17:05:46Z"
                  }
                ]
              }
            ],
            "branch": [
              {
                "since": "2026-12-06T16:53:49Z",
                "ended": "2026-12-06T16:54:57Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-06T16:53:49Z"
                },
                "detail": "The plan moves the shared build configuration into three convention plugins in an included build-logic build, with the test-set parser's tests run by check, then fills the javadoc jars with Dokka's pages and defines a signed rehearsal repository that the build empties first, proving each step by comparing the published files with the step before.",
                "branch": "feat/issue-25-convention-plugins"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-06T16:54:57Z",
                "ended": "2026-12-06T17:11:55Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-06T17:11:05Z",
                  "note": "api-reference-check reported done; Quality Review next"
                },
                "detail": "Passed. A throwaway KDoc link to a missing type fails dokkaGeneratePublicationHtml (warningCount=2, both naming the link), and it passes again once the file is removed. The eight generated POM and module files are byte-identical to the before-state taken with Dokka applied and the jars still empty. The resolved graph is unchanged by the switch, and against step 1 it only adds Dokka's 12 configurations. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. The rehearsal's dry run has no MavenCentral task, four publish-to-rehearsal tasks and the cleanup ahead of them all. The signed rehearsal writes exactly GeneralTools, GeneralTools-jvm, GeneralTools-js and GeneralTools-wasm-js, each with its POM, module file, main artifact, sources and javadoc jars, every file signed, and each POM and module file identical to the generated one. The four javadoc jars hold one identical listing of 185 pages, with the index, the three package pages and the pages of Color, Point, Rectangle, TwoDoubles and AxisAlignedBox; the empty jars held none. A second rehearsal empties the repository (a planted file is gone) and writes the four components again. build succeeds with 406 JVM, 354 JS and 354 Wasm tests, runs build-logic's tests, and runs no Dokka task. The change set is the eight edited files and the new Rehearsal.kt beside the planning and generated board files.",
                "stages": [
                  {
                    "id": "conventions",
                    "name": "The conventions",
                    "state": "done",
                    "rows": [
                      "build-logic-build",
                      "publishing-convention",
                      "multiplatform-library-convention",
                      "test-set-convention",
                      "catalog-in-conventions",
                      "group-and-version",
                      "readme-build-test",
                      "changelog"
                    ],
                    "brief": "The shared build configuration lives in convention plugins in an included build, and the library applies them",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "before-state",
                        "name": "Take the before-state",
                        "state": "done",
                        "finished": "2026-12-06T16:56:19Z"
                      },
                      {
                        "id": "catalog",
                        "name": "Add the JUnit entries and the catalog's header",
                        "state": "done",
                        "finished": "2026-12-06T16:56:37Z"
                      },
                      {
                        "id": "build-logic",
                        "name": "Add the included build, its constants, helper, parser and tests",
                        "state": "done",
                        "finished": "2026-12-06T16:57:10Z"
                      },
                      {
                        "id": "plugins",
                        "name": "Write the three conventions",
                        "state": "done",
                        "finished": "2026-12-06T16:57:40Z"
                      },
                      {
                        "id": "module",
                        "name": "Move the module onto them",
                        "state": "done",
                        "finished": "2026-12-06T16:58:19Z"
                      },
                      {
                        "id": "documents",
                        "name": "Update the README and the CHANGELOG",
                        "state": "done",
                        "finished": "2026-12-06T16:58:47Z"
                      }
                    ],
                    "started": "2026-12-06T16:54:57Z",
                    "finished": "2026-12-06T16:58:52Z",
                    "report": "The before-state is taken (the literal scan shows the project version and the toolchain resolver's; build-logic does not exist yet; the failure text, the resolved graph and the eight publication files are saved). The catalog gains the JUnit entries and its header names its three readers. The included build build-logic holds GeneralToolsBuild (the Java floor), the catalog helper, parseTestLevels and its deterministic-set test class, and the three conventions generaltools.published-library, generaltools.kotlin-multiplatform-library and generaltools.test-sets. The module script applies the multiplatform convention and keeps only its own dependencies, coordinates and POM name and description; the group and the version are in gradle.properties; settings.gradle.kts includes build-logic. The README and the CHANGELOG are updated. The build configures. No deviation from the plan."
                  },
                  {
                    "id": "conventions-check",
                    "name": "Conventions proof",
                    "state": "done",
                    "rows": [
                      "publication-comparison"
                    ],
                    "brief": "The published files, the resolved dependencies and the API dumps are unchanged, and the tests and the test-set selection behave as before",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "literals",
                        "name": "Scan for version literals",
                        "state": "done",
                        "finished": "2026-12-06T16:59:04Z"
                      },
                      {
                        "id": "parser-tests",
                        "name": "Run the parser tests and probe them",
                        "state": "done",
                        "finished": "2026-12-06T16:59:28Z"
                      },
                      {
                        "id": "dependency-graph",
                        "name": "Compare the resolved graph",
                        "state": "done",
                        "finished": "2026-12-06T16:59:38Z"
                      },
                      {
                        "id": "published-files",
                        "name": "Compare the generated publication files",
                        "state": "done",
                        "finished": "2026-12-06T16:59:56Z"
                      },
                      {
                        "id": "api-dumps",
                        "name": "Check the API dumps",
                        "state": "done",
                        "finished": "2026-12-06T17:00:07Z"
                      },
                      {
                        "id": "full-build",
                        "name": "Run the build and count the tests",
                        "state": "done",
                        "finished": "2026-12-06T17:00:26Z"
                      },
                      {
                        "id": "selection",
                        "name": "Select test sets",
                        "state": "done",
                        "finished": "2026-12-06T17:00:39Z"
                      },
                      {
                        "id": "unknown-set",
                        "name": "Check the failure text",
                        "state": "done",
                        "finished": "2026-12-06T17:00:49Z"
                      },
                      {
                        "id": "task-graph",
                        "name": "Read the task graph",
                        "state": "done",
                        "finished": "2026-12-06T17:01:02Z"
                      },
                      {
                        "id": "wiring-probe",
                        "name": "Probe the check wiring",
                        "state": "done",
                        "finished": "2026-12-06T17:01:15Z"
                      },
                      {
                        "id": "configuration-cache",
                        "name": "Store and reuse the cache",
                        "state": "done",
                        "finished": "2026-12-06T17:01:28Z"
                      },
                      {
                        "id": "change-set",
                        "name": "Read the change set",
                        "state": "done",
                        "finished": "2026-12-06T17:01:42Z"
                      }
                    ],
                    "started": "2026-12-06T16:58:52Z",
                    "finished": "2026-12-06T17:01:48Z",
                    "report": "Passed. The literal scan prints one line, the toolchain resolver's version in settings.gradle.kts. The deterministic-set parser tests run 8 with 0 failures; with .distinct() removed, the three tests that depend on it fail, and the restored parser passes 8 of 8 again. The resolved dependency graph (986 lines) and the eight generated POM and module files of the four publications are byte-identical to the baseline's. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. build succeeds, runs build-logic's tests, and runs 406 JVM, 354 JS and 354 Wasm tests; -PtestLevel=deterministic,e2e prints its selection line once and runs 19, 18 and 18. An unknown set fails with the same text as before. The dry run reaches build-logic's tests with no -PtestLevel and with deterministic, and not with component; a failing parser test fails check. The configuration cache is stored and then reused with no problem reported. The change set is the six edited build and document files and the nine new build-logic files, beside the planning and generated board files; build.gradle.kts is 31 lines.",
                    "result": "passed"
                  },
                  {
                    "id": "api-reference",
                    "name": "The API reference",
                    "state": "done",
                    "rows": [
                      "build-logic-build",
                      "catalog-in-conventions",
                      "javadoc-jars",
                      "rehearsal-repository",
                      "readme-build-test",
                      "changelog"
                    ],
                    "brief": "Each component's javadoc jar holds Dokka's output and a rehearsal repository can hold the signed set",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "dokka-wiring",
                        "name": "Add Dokka and its mode",
                        "state": "done",
                        "finished": "2026-12-06T17:05:25Z"
                      },
                      {
                        "id": "dokka-run",
                        "name": "Run Dokka under failOnWarning",
                        "state": "done",
                        "finished": "2026-12-06T17:06:22Z"
                      },
                      {
                        "id": "kdoc-corrections",
                        "name": "Correct the KDoc Dokka reports, if any",
                        "state": "done",
                        "finished": "2026-12-06T17:06:27Z"
                      },
                      {
                        "id": "before-state",
                        "name": "Take the before-state",
                        "state": "done",
                        "finished": "2026-12-06T17:06:52Z"
                      },
                      {
                        "id": "javadoc-jars",
                        "name": "Switch the javadoc jars to Dokka",
                        "state": "done",
                        "finished": "2026-12-06T17:06:59Z"
                      },
                      {
                        "id": "rehearsal",
                        "name": "Define the rehearsal repository",
                        "state": "done",
                        "finished": "2026-12-06T17:07:34Z"
                      },
                      {
                        "id": "documents",
                        "name": "Update the README and the CHANGELOG",
                        "state": "done",
                        "finished": "2026-12-06T17:07:46Z"
                      }
                    ],
                    "started": "2026-12-06T17:01:48Z",
                    "finished": "2026-12-06T17:07:50Z",
                    "report": "The catalog gains the dokka version and plugin alias, gradle.properties sets Dokka's V2 mode, build-logic puts the Dokka plugin on the conventions' classpath, and the publishing convention applies Dokka with failOnWarning on every Dokka publication. Dokka's first run passed with no warning and wrote build/dokka/html (185 pages), so no KDoc needed correcting. The before-state, taken with Dokka applied and the javadoc jars still empty, shows the eight publication files unchanged from step 1. The multiplatform convention then names Dokka's publication task as the javadoc jar, the publishing convention defines the signed rehearsal repository under build/rehearsal-repo with one shared cleanup task ahead of every publish to it, and the README and the CHANGELOG are updated. No deviation from the plan."
                  },
                  {
                    "id": "api-reference-check",
                    "name": "API reference proof",
                    "state": "done",
                    "rows": [
                      "publication-comparison",
                      "javadoc-jars",
                      "rehearsal-repository"
                    ],
                    "brief": "Only the javadoc jars change, they hold Dokka's pages, and the rehearsal repository holds the signed components",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "warning-probe",
                        "name": "Probe failOnWarning",
                        "state": "done",
                        "finished": "2026-12-06T17:08:32Z"
                      },
                      {
                        "id": "published-files",
                        "name": "Compare the generated publication files",
                        "state": "done",
                        "finished": "2026-12-06T17:08:44Z"
                      },
                      {
                        "id": "dependency-graph",
                        "name": "Compare the resolved graph",
                        "state": "done",
                        "finished": "2026-12-06T17:08:55Z"
                      },
                      {
                        "id": "api-dumps",
                        "name": "Check the API dumps",
                        "state": "done",
                        "finished": "2026-12-06T17:09:02Z"
                      },
                      {
                        "id": "rehearsal-dry-run",
                        "name": "Read the rehearsal task graph",
                        "state": "done",
                        "finished": "2026-12-06T17:09:24Z"
                      },
                      {
                        "id": "rehearsal",
                        "name": "Publish to the rehearsal repository and read it",
                        "state": "done",
                        "finished": "2026-12-06T17:09:58Z"
                      },
                      {
                        "id": "javadoc-jars",
                        "name": "Read the javadoc jars",
                        "state": "done",
                        "finished": "2026-12-06T17:10:18Z"
                      },
                      {
                        "id": "cleanup",
                        "name": "Check that the repository is emptied",
                        "state": "done",
                        "finished": "2026-12-06T17:10:26Z"
                      },
                      {
                        "id": "full-build",
                        "name": "Run the build",
                        "state": "done",
                        "finished": "2026-12-06T17:10:49Z"
                      },
                      {
                        "id": "change-set",
                        "name": "Read the change set",
                        "state": "done",
                        "finished": "2026-12-06T17:11:01Z"
                      }
                    ],
                    "started": "2026-12-06T17:07:50Z",
                    "finished": "2026-12-06T17:11:05Z",
                    "report": "Passed. A throwaway KDoc link to a missing type fails dokkaGeneratePublicationHtml (warningCount=2, both naming the link), and it passes again once the file is removed. The eight generated POM and module files are byte-identical to the before-state taken with Dokka applied and the jars still empty. The resolved graph is unchanged by the switch, and against step 1 it only adds Dokka's 12 configurations. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. The rehearsal's dry run has no MavenCentral task, four publish-to-rehearsal tasks and the cleanup ahead of them all. The signed rehearsal writes exactly GeneralTools, GeneralTools-jvm, GeneralTools-js and GeneralTools-wasm-js, each with its POM, module file, main artifact, sources and javadoc jars, every file signed, and each POM and module file identical to the generated one. The four javadoc jars hold one identical listing of 185 pages, with the index, the three package pages and the pages of Color, Point, Rectangle, TwoDoubles and AxisAlignedBox; the empty jars held none. A second rehearsal empties the repository (a planted file is gone) and writes the four components again. build succeeds with 406 JVM, 354 JS and 354 Wasm tests, runs build-logic's tests, and runs no Dokka task. The change set is the eight edited files and the new Rehearsal.kt beside the planning and generated board files.",
                    "result": "passed"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-06T17:11:55Z",
                "ended": "2026-12-06T17:26:17Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-06T17:11:55Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-06",
                    "at": "2026-12-06T17:26:17Z",
                    "findings": {},
                    "route": "re-plan-then-remediation",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "7-kotlin-multiplatform/25-convention-plugins/ca070e8d/tests/index.html",
                    "note": "5 findings (1 minor, 4 other; 5 test), none in the code. The code is correct against the plan; the tests leave gaps: no test reaches the catalog helper's miss branches or the shared cleanup task's reuse branch, the build-logic tests are bound to one test set, no test fixes that set names are case-sensitive, and the configuration cache was not exercised on the API-reference and rehearsal tasks."
                  }
                ]
              },
              {
                "since": "2026-12-06T18:34:29Z",
                "ended": "2026-12-06T18:52:17Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-06T18:34:29Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "qa": [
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
                    "note": "6 findings (6 minor; 6 test), none in the code. The code matches the revised plan, and the first review's gaps are closed; six small gaps are left. The rehearsal tests reach child projects only, not the root project the build applies the convention to; no test pins the test classes to their sets' packages; the seven set names are kept in more than one list; and the plan's test plan does not name the pre-commit check, does not record the configuration cache on the API-reference tasks, and does not list the test-set selection among its manual proofs. They are fixed on the spot, with no further review."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-06T17:26:17Z",
                "ended": "2026-12-06T18:34:29Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-06T18:33:35Z",
                  "note": "build-tests-check"
                },
                "detail": "Passed. Each set's task runs its own tests: test 26, componentTest 6 (CatalogTest), integrationTest 7 (RehearsalWiringTest, SharedRehearsalCleanupTest), deterministicTest 13 (BuildLogicTestTasksTest, ParseTestLevelsTest), and gatingTest passes with none. Breaking the catalog's miss message fails the 2 missing-entry tests of 6; removing the cleanup's reuse branch fails 4 of 7 integration tests; changing the suffix the wiring picks tasks by fails 1 of 7; each break was reverted and the 26 tests pass again. check runs build-logic's test with no -PtestLevel, and exactly componentTest, integrationTest, deterministicTest, componentTest then integrationTest, or gatingTest for those selections. With a component test broken, check fails on componentTest under the component selection and succeeds under the deterministic one. The configuration cache stores and then reuses the component selection's check with no problem reported. build succeeds with 406 JVM, 354 JS and 354 Wasm tests and build-logic's 26, through its test task alone. The change set is the plan's list.",
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Revise the plan for tests of the catalog helper and the shared cleanup task, and for a per-set binding of the build-logic tests",
                      "state": "done",
                      "started": "2026-12-06T17:27:17Z",
                      "finished": "2026-12-06T18:25:38Z",
                      "report": "The plan gains a third step, the build's own tests. Each test set of build-logic gets a task of its own, which check runs when -PtestLevel selects it. The catalog helper gets component tests against mocks. The shared cleanup task and the rehearsal wiring get integration tests on Gradle's project model, with no keyring. The plan as it stood before is kept under superseded/."
                    },
                    {
                      "name": "Add the case-sensitivity test and store and reuse the configuration cache on the API-reference and cleanup tasks",
                      "state": "done",
                      "started": "2026-12-06T17:27:17Z",
                      "finished": "2026-12-06T17:28:58Z",
                      "report": "The parser's tests now fix that set names are case-sensitive and that a padded unknown name is reported trimmed (10 tests pass). The configuration cache stored, then reused, an entry for the cleanup and API-reference tasks, with no problem reported."
                    },
                    {
                      "name": "Build the tests and the binding the revised plan settles",
                      "state": "done",
                      "started": "2026-12-06T18:25:38Z",
                      "finished": "2026-12-06T18:33:35Z",
                      "report": "Passed. Each set's task runs its own tests: test 26, componentTest 6 (CatalogTest), integrationTest 7 (RehearsalWiringTest, SharedRehearsalCleanupTest), deterministicTest 13 (BuildLogicTestTasksTest, ParseTestLevelsTest), and gatingTest passes with none. Breaking the catalog's miss message fails the 2 missing-entry tests of 6; removing the cleanup's reuse branch fails 4 of 7 integration tests; changing the suffix the wiring picks tasks by fails 1 of 7; each break was reverted and the 26 tests pass again. check runs build-logic's test with no -PtestLevel, and exactly componentTest, integrationTest, deterministicTest, componentTest then integrationTest, or gatingTest for those selections. With a component test broken, check fails on componentTest under the component selection and succeeds under the deterministic one. The configuration cache stores and then reuses the component selection's check with no problem reported. build succeeds with 406 JVM, 354 JS and 354 Wasm tests and build-logic's 26, through its test task alone. The change set is the plan's list."
                    }
                  ]
                },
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
                  }
                ]
              },
              {
                "since": "2026-12-06T18:52:17Z",
                "ended": "2026-12-06T19:04:26Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-06T19:02:33Z",
                  "note": "2 of 2 sub-steps done"
                },
                "detail": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes.",
                "remediation": {
                  "pass": 2,
                  "route": "on-the-spot",
                  "steps": [
                    {
                      "name": "Test the rehearsal helpers on the root project, pin every test class to its set's package, and keep the set names in one list",
                      "state": "done",
                      "started": "2026-12-06T18:52:17Z",
                      "finished": "2026-12-06T19:02:33Z",
                      "report": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes."
                    },
                    {
                      "name": "Name the pre-commit check in the test plan, record the configuration cache on the API-reference tasks, and list the test-set selection among the manual proofs",
                      "state": "done",
                      "started": "2026-12-06T18:52:17Z",
                      "finished": "2026-12-06T19:02:33Z",
                      "report": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes."
                    }
                  ]
                },
                "qa": [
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
                    "note": "6 findings (6 minor; 6 test), none in the code. The code matches the revised plan, and the first review's gaps are closed; six small gaps are left. The rehearsal tests reach child projects only, not the root project the build applies the convention to; no test pins the test classes to their sets' packages; the seven set names are kept in more than one list; and the plan's test plan does not name the pre-commit check, does not record the configuration cache on the API-reference tasks, and does not list the test-set selection among its manual proofs. They are fixed on the spot, with no further review."
                  }
                ]
              }
            ]
          },
          "rowNames": {
            "build-logic-build": "The included `build-logic` build",
            "publishing-convention": "The publishing convention",
            "multiplatform-library-convention": "The multiplatform-library convention",
            "test-set-convention": "The `-PtestLevel` filter",
            "catalog-in-conventions": "The catalog as the conventions read it",
            "group-and-version": "The group and the project version",
            "javadoc-jars": "The javadoc jars",
            "rehearsal-repository": "The rehearsal repository",
            "publication-comparison": "The proof of each step",
            "readme-build-test": "The README's Build & test section",
            "changelog": "The CHANGELOG entry"
          },
          "recon": {
            "interview": {
              "reconstructed": true,
              "ended": null,
              "trail": [],
              "milestones": []
            }
          }
        },
        "tests": {
          "updated": "2026-12-06T19:02:33Z",
          "added": [
            {
              "class": "ParseTestLevelsTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/ParseTestLevelsTest.kt",
              "tests": 10,
              "rows": [
                "test-set-convention"
              ],
              "stage": "build-tests",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-06T19:02:33Z"
              }
            },
            {
              "class": "CatalogTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/generaltools/build/CatalogTest.kt",
              "tests": 6,
              "rows": [
                "catalog-in-conventions"
              ],
              "stage": "build-tests",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-06T19:02:33Z"
              }
            },
            {
              "class": "SharedRehearsalCleanupTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/SharedRehearsalCleanupTest.kt",
              "tests": 5,
              "rows": [
                "rehearsal-repository"
              ],
              "stage": "build-tests",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-06T19:02:33Z"
              }
            },
            {
              "class": "RehearsalWiringTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/RehearsalWiringTest.kt",
              "tests": 4,
              "rows": [
                "rehearsal-repository"
              ],
              "stage": "build-tests",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-06T19:02:33Z"
              }
            },
            {
              "class": "BuildLogicTestTasksTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/BuildLogicTestTasksTest.kt",
              "tests": 3,
              "rows": [
                "test-set-convention"
              ],
              "stage": "build-tests",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-06T19:02:33Z"
              }
            },
            {
              "class": "TestSetPackagesTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/TestSetPackagesTest.kt",
              "tests": 1,
              "rows": [
                "test-set-convention"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-06T19:02:33Z"
              }
            }
          ],
          "amended": [],
          "relevant": [],
          "rowNames": {
            "test-set-convention": "The `-PtestLevel` filter",
            "catalog-in-conventions": "The catalog as the conventions read it",
            "rehearsal-repository": "The rehearsal repository"
          }
        },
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
            }
          ],
          "activeMs": 14483000,
          "untimed": 1,
          "rows": 13,
          "asBuilt": {
            "amended": 6,
            "as-planned": 4,
            "deviated": 1,
            "pending": 2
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
          "merged": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "All build configuration lives in one script, with nothing a second module could share (#25). The published javadoc jars are empty, and there is no file repository to rehearse a publication against.",
        "evidence": [
          "`build.gradle.kts:16-153` — targets, pins, tests and publishing in one script",
          "`build.gradle.kts:127` — `KotlinMultiplatform(javadocJar = JavadocJar.Empty(), ...)`"
        ],
        "source": "architecture.md",
        "link": "architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "included-build-logic",
          "name": "An included `build-logic` build with publishing, multiplatform-library and test-set conventions; then Dokka output in the javadoc jars, with `failOnWarning`, and the rehearsal repository",
          "verdict": "accepted",
          "why": "The organization's convention names a `build-logic` build; each step leaves the publication files identical or changes exactly one thing in them.",
          "source": "architecture.md S12",
          "link": "architecture.md#s12-build-logic"
        },
        {
          "id": "buildsrc-or-one-plugin",
          "name": "`buildSrc`, or one plugin class for every module",
          "verdict": "declined",
          "why": "A change to `buildSrc` invalidates the whole build, and one plugin for every module would force the Kotlin plugin onto the umbrella.",
          "wins": "If the build had one kind of module.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "typed-accessors",
          "name": "Typed catalog accessors inside the convention plugins, through the generated class or a third-party plugin",
          "verdict": "declined",
          "why": "The first relies on an internal generated class and on one catalog name; the second puts a young plugin in the build path to save a handful of string lookups.",
          "wins": "If Gradle made the accessors available to precompiled script plugins.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "dokka-in-check",
          "name": "A Dokka job in `check` for 3.0.0",
          "verdict": "declined",
          "why": "It costs a Dokka run on every build, and it is the CI job #19 defines with the site and the workflow around it.",
          "wins": "If #19 landed before the release.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An included `build-logic` build holds the publishing, multiplatform-library and test-set conventions, and the one module applies them.",
            "ref": "architecture.md#s12-build-logic",
            "excerpt": {
              "ref": "architecture.md#s12-build-logic",
              "heading": "S12. Build logic",
              "paragraph": "Responsibility: hold every piece of build configuration that more than one module needs, once, as convention plugins the modules apply. · Placement: an included build, `build-logic/`, brought in through `pluginManagement { includeBuild(\"build-logic\") }`. Precompiled script plugins are the entry points; logic that deserves a name or a test is a plain Kotlin class beside them (`convention-plugins`; the JVM-library convention arrives with its first module in `module-split`). · Owns: · a publishing convention: the publishing plugin, signing of every publication, the shared POM metadata, Dokka …",
              "hash": "09415a245863"
            }
          },
          {
            "text": "The group and the version move to `gradle.properties`, written once for every module.",
            "ref": "architecture.md#s12-build-logic",
            "excerpt": {
              "ref": "architecture.md#s12-build-logic",
              "heading": "S12. Build logic",
              "paragraph": "Responsibility: hold every piece of build configuration that more than one module needs, once, as convention plugins the modules apply. · Placement: an included build, `build-logic/`, brought in through `pluginManagement { includeBuild(\"build-logic\") }`. Precompiled script plugins are the entry points; logic that deserves a name or a test is a plain Kotlin class beside them (`convention-plugins`; the JVM-library convention arrives with its first module in `module-split`). · Owns: · a publishing convention: the publishing plugin, signing of every publication, the shared POM metadata, Dokka …",
              "hash": "09415a245863"
            }
          },
          {
            "text": "Each published component's javadoc jar becomes its Dokka output, generated in Dokka's V2 mode with `failOnWarning`.",
            "ref": "architecture.md#s15-api-reference-jars",
            "excerpt": {
              "ref": "architecture.md#s15-api-reference-jars",
              "heading": "S15. API reference jars",
              "paragraph": "Responsibility: ship each published component's API reference as its javadoc jar. · Placement: the publishing convention applies Dokka 2 in V2 mode and sets `failOnWarning`; each library convention, and the umbrella's script, names the Dokka publication task as the source of its javadoc jar; the root script aggregates the library modules and sets `failOnWarning` too (`convention-plugins`; the aggregation of two modules and the umbrella's jar arrive with `module-split`). · Owns: the javadoc jars of all six components. Each of the core module's four carries the same Dokka output, with the pages …",
              "hash": "a31a59bb0382"
            }
          },
          {
            "text": "The publishing convention defines the file repository that the release rehearsal publishes to.",
            "ref": "architecture.md#s16-publication-proof-and-release-set",
            "excerpt": {
              "ref": "architecture.md#s16-publication-proof-and-release-set",
              "heading": "S16. Publication proof and release set",
              "paragraph": "Responsibility: prove the published shape before anything is uploaded, and make an upload hold the whole set or nothing. · Placement: the publishing convention and the root script. The comparison is a procedure, not a task, and every remaining unit that touches the build runs it, from `kotlin-logging-version` on. `convention-plugins` adds the rehearsal repository; `module-split` adds the release set and the component-set assertion; `release` runs the whole (section 11.4). · Owns: · the publication comparison: the generated POM and Gradle module file of every publication, built at one checkout …",
              "hash": "47a4d7c418e6"
            }
          }
        ],
        "defense": "Build restructuring in two steps, each checked by the publication comparison: after the conventions every POM and module file is identical, jar and klib hashes included; after Dokka only the javadoc jars differ, from empty to Dokka pages.",
        "tests": [
          "`jsNodeTest` and `wasmJsNodeTest` still run 354 tests each, and `-PtestLevel` still selects on every test task"
        ],
        "risks": [
          "Dokka's `failOnWarning` runs on the existing KDoc for real here; from then on a broken KDoc link fails every task that builds a javadoc jar, and CI does not run Dokka until #19, so the unit's own Dokka run or the rehearsal catches it",
          "The publication comparison depends on the checkout path, since a klib records absolute source paths: both sides are built at one path, in sequence"
        ],
        "source": "architecture.md §11.2, unit 4",
        "link": "architecture.md#112-remaining-units-and-landing-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Not started; maps to the existing issue #25."
      }
    },
    {
      "id": "java-floor",
      "group": "Remaining units",
      "name": "Java floor 17, guarded in check",
      "system": "java-floor",
      "where": "build-logic/, settings.gradle.kts",
      "unit": {
        "n": 5,
        "slug": "java-floor",
        "blockedBy": [
          25
        ],
        "issue": 23,
        "dates": {
          "created": "2026-11-21",
          "landed": null
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "The Java floor and the build's toolchain are one setting, with no `-Xjdk-release` and no guard in `check` (#23). The next toolchain bump would raise the shipped bytecode unnoticed, as 2.2.0 shipped at class-file major 67, usable only from JDK 23.",
        "evidence": [
          "`build.gradle.kts:31` — `val jvmFloor = 17`, feeding `jvmToolchain` (:35), `jvmTarget` (:51) and the by-hand attribute (:54)",
          "`settings.gradle.kts:2` — the foojay toolchain resolver 1.0.0",
          "`architecture.md` §3.2 — the released 2.2.0 is class-file major 67 and declares `org.gradle.jvm.version` 23"
        ],
        "source": "architecture.md",
        "link": "architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "release-flag-and-guard",
          "name": "One constant driving `jvmTarget` and `-Xjdk-release` and the published attribute, no toolchain, and `verifyJavaFloor` in `check`",
          "verdict": "accepted",
          "why": "The floor becomes a property of the output, stated once and checked on the classes and the dependencies, whatever JDK runs the build.",
          "source": "architecture.md S13",
          "link": "architecture.md#s13-java-floor"
        },
        {
          "id": "toolchain-floor",
          "name": "`jvmToolchain(17)` as the Java floor",
          "verdict": "declined",
          "why": "One setting for two things: the next toolchain bump would raise the shipped bytecode without anyone deciding it, a clean machine must download a JDK, and the dependencies' floor stays unchecked.",
          "wins": "If the build JDK were fixed at the floor for good.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "jvmtarget-alone",
          "name": "`jvmTarget` alone, without `-Xjdk-release`",
          "verdict": "declined",
          "why": "It fixes the class-file version but leaves every newer JDK API callable from a newer build JDK, a failure that shows only at run time on Java 17.",
          "wins": "If the build always ran on JDK 17.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One floor constant, 17, drives `jvmTarget` and `-Xjdk-release` inside the `jvm` target and the published `TargetJvmVersion` attribute.",
            "ref": "architecture.md#s13-java-floor",
            "excerpt": {
              "ref": "architecture.md#s13-java-floor",
              "heading": "S13. Java floor",
              "paragraph": "Responsibility: make 17 the oldest Java release every JVM artifact runs on, state it once, and fail `check` when the built output or its dependencies break it. · Placement: `build-logic` (`java-floor`): one constant, one registration entry point that every module publishing a JVM variant calls, and the guard task. · Owns: · compile settings, both from the constant: `jvmTarget` and `-Xjdk-release` at the same value. In the multiplatform module they sit inside `jvm { compilerOptions }`, so the flag does not reach the web compilations; in the Kotlin/JVM module on the `kotlin {}` extension. The …",
              "hash": "677ff2ca441b"
            }
          },
          {
            "text": "The build requests no toolchain, so the toolchain resolver leaves the settings.",
            "ref": "architecture.md#s13-java-floor",
            "excerpt": {
              "ref": "architecture.md#s13-java-floor",
              "heading": "S13. Java floor",
              "paragraph": "Responsibility: make 17 the oldest Java release every JVM artifact runs on, state it once, and fail `check` when the built output or its dependencies break it. · Placement: `build-logic` (`java-floor`): one constant, one registration entry point that every module publishing a JVM variant calls, and the guard task. · Owns: · compile settings, both from the constant: `jvmTarget` and `-Xjdk-release` at the same value. In the multiplatform module they sit inside `jvm { compilerOptions }`, so the flag does not reach the web compilations; in the Kotlin/JVM module on the `kotlin {}` extension. The …",
              "hash": "677ff2ca441b"
            }
          },
          {
            "text": "`verifyJavaFloor` runs in `check`, reading the class-file versions of the jar and its runtime classpath and the attribute of every published JVM variant.",
            "ref": "architecture.md#s13-java-floor",
            "excerpt": {
              "ref": "architecture.md#s13-java-floor",
              "heading": "S13. Java floor",
              "paragraph": "Responsibility: make 17 the oldest Java release every JVM artifact runs on, state it once, and fail `check` when the built output or its dependencies break it. · Placement: `build-logic` (`java-floor`): one constant, one registration entry point that every module publishing a JVM variant calls, and the guard task. · Owns: · compile settings, both from the constant: `jvmTarget` and `-Xjdk-release` at the same value. In the multiplatform module they sit inside `jvm { compilerOptions }`, so the flag does not reach the web compilations; in the Kotlin/JVM module on the `kotlin {}` extension. The …",
              "hash": "677ff2ca441b"
            }
          }
        ],
        "defense": "Build-only: the floor becomes a property of the output, stated once and checked on the classes and their runtime classpath, whatever JDK runs the build. It comes before the split, so the two new modules are created at the floor.",
        "tests": [
          "`check`: `verifyJavaFloor`, which fails when the target or the attribute is taken away; a probe calling a JDK 21 API does not compile on a newer JDK"
        ],
        "risks": [
          "`-Xjdk-release` is an unstable compiler flag that needs the compile JDK's `ct.sym`; if a later Kotlin drops or renames it, the guard still holds the class-file version and the published attribute"
        ],
        "source": "architecture.md §11.2, unit 5",
        "link": "architecture.md#112-remaining-units-and-landing-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Not started; maps to the existing issue #23."
      }
    },
    {
      "id": "module-split",
      "group": "Remaining units",
      "name": "Module split: core, desktop and the umbrella",
      "system": "module-layout-and-published-shape",
      "where": "GeneralTools-core/, GeneralTools-desktop/, GeneralTools/",
      "unit": {
        "n": 6,
        "slug": "module-split",
        "blockedBy": [
          20,
          23
        ],
        "issue": 21,
        "dates": {
          "created": "2026-11-11",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The library is one module, so every JVM consumer gets the AWT and commons-io desktop code with the shared types, and module and artifact names cannot change after 3.0.0 without a break (#21). A plain Maven consumer of the root artifact gets no classes and must depend on `GeneralTools-jvm` (#17).",
        "evidence": [
          "`build.gradle.kts:126` — one coordinate, `GeneralTools`",
          "`src/jvmMain/kotlin/generaltools/UserActions.kt:3-14` — commons-io and AWT imports, the only file that uses them",
          "`README.md` — Maven consumers depend on `GeneralTools-jvm`"
        ],
        "source": "architecture.md",
        "link": "architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "three-modules",
          "name": "`GeneralTools-core` (multiplatform), `GeneralTools-desktop` (JVM, depending on the core) and a source-less `GeneralTools` umbrella over both, at one version, with a constraint against a stale 2.2.0 and the root POM rewritten for plain Maven",
          "verdict": "accepted",
          "why": "2.x consumers keep their coordinate, plain-Maven consumers get real classes, and no build ends up with two copies of the same classes; the split is cheapest before the first multiplatform release.",
          "source": "architecture.md S14",
          "link": "architecture.md#s14-module-layout-and-published-shape"
        },
        {
          "id": "one-module",
          "name": "One module for everything, with the desktop code in its JVM source set",
          "verdict": "declined",
          "why": "Every JVM consumer gets the desktop code, and a later Android family could not leave it out of the one `jvm` variant.",
          "wins": "If no second device family were ever planned and the desktop code had no dependency of its own.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "miscjvm-in-desktop",
          "name": "`MiscJvm.kt` in the desktop module",
          "verdict": "declined",
          "why": "Its functions compile into the facade class `MiscKt`, which cannot span two jars; another module would move them to another class, a binary break outside the break set.",
          "wins": "If that binary break were acceptable and the three functions drove a desktop.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "desktop-package",
          "name": "A package of its own for the desktop code",
          "verdict": "declined",
          "why": "It renames `UserActionsKt`'s package, a source and binary break outside the break set, to help a way of consuming the library no consumer uses.",
          "wins": "If a consumer needed core and desktop together on the module path.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "desktop-without-core",
          "name": "The desktop module without a dependency on the core module",
          "verdict": "declined",
          "why": "An application declaring only its family's artifact would get no `Color` or geometry, and adding the dependency later would change what its consumers resolve.",
          "wins": "If the desktop code were a standalone tool whose consumers must not receive the core.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "version-per-module",
          "name": "A version per module",
          "verdict": "declined",
          "why": "The modules are one library cut by device family: the umbrella would need a compatibility table, and one tag, release and CHANGELOG section would stop describing what was published.",
          "wins": "If the modules had different release cadences and consumers of only one of them.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "lowercase-names",
          "name": "Lowercase artifact names (`generaltools-core`)",
          "verdict": "declined",
          "why": "Beside the mixed-case `GeneralTools` umbrella the library would have two spellings, permanently, since coordinates are case-sensitive and cannot be withdrawn.",
          "wins": "If the umbrella's coordinate were changing too.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "no-umbrella",
          "name": "No `GeneralTools` 3.0.0 at all: consumers move to the new artifacts",
          "verdict": "declined",
          "why": "Every 2.x consumer would change its coordinate, and a build still holding `GeneralTools:2.2.0` beside the new artifacts would have two copies of every class with nothing to align them.",
          "wins": "If no 2.x consumer existed.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "multiplatform-umbrella",
          "name": "A multiplatform umbrella",
          "verdict": "declined",
          "why": "Three more Central components and two empty klibs that tie the umbrella to Kotlin 2.4 on the web, for no prior art; every 2.x consumer is a JVM build.",
          "wins": "If a project with web targets had to declare the one line `GeneralTools` in its common code.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "metadata-only-umbrella",
          "name": "A metadata-only umbrella (a POM with no jar)",
          "verdict": "declined",
          "why": "Maven's dependency type defaults to `jar`, so a consumer keeping its 2.x declaration would fail; an empty jar costs nothing.",
          "wins": "If Maven consumers declared `<type>pom</type>`.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "kotlin-umbrella",
          "name": "The umbrella as a Kotlin/JVM module",
          "verdict": "declined",
          "why": "The Kotlin plugin on a module with no source writes an empty ABI dump and puts explicit-API rules on it; `java-library` publishes the same files.",
          "wins": "If the umbrella held Kotlin source.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "capabilities",
          "name": "Capabilities for duplicate protection",
          "verdict": "declined",
          "why": "Core and desktop would both declare the capability and collide with each other and with the umbrella in every ordinary build; capabilities have no Maven form.",
          "wins": "If one module alone replaced the old artifact.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "desktop-multiplatform",
          "name": "The desktop module as a multiplatform module with only a `jvm()` target",
          "verdict": "declined",
          "why": "It adds an empty root artifact and a `-jvm` artifact and brings the empty-root problem back for Maven consumers, for no gain while the desktop family has one target.",
          "wins": "If the desktop family gained a second target.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The library becomes three modules at one version: the multiplatform `GeneralTools-core`, the Kotlin/JVM `GeneralTools-desktop` and the source-less `java-library` umbrella `GeneralTools`.",
            "ref": "architecture.md#s14-module-layout-and-published-shape",
            "excerpt": {
              "ref": "architecture.md#s14-module-layout-and-published-shape",
              "heading": "S14. Module layout and published shape",
              "paragraph": "Responsibility: decide which code ships in which artifact, how the artifacts depend on each other, and what a consumer's build resolves. · Placement: three Gradle modules, each in a folder named after it, each project named after its artifact; the settings file; each module's own script (`module-split`).",
              "hash": "cebcde00f4d4"
            }
          },
          {
            "text": "`MiscJvm.kt` stays in the core module's JVM source set, on the facade class it shares with the common helpers.",
            "ref": "architecture.md#s8-misc-helpers",
            "excerpt": {
              "ref": "architecture.md#s8-misc-helpers",
              "heading": "S8. Misc helpers",
              "paragraph": "Responsibility: the small general helpers, split by what they need from the platform. · Placement: the core module: `Misc.kt` (common) and `MiscJvm.kt` (JVM source set), both starting with `@file:JvmMultifileClass` and `@file:JvmName(\"MiscKt\")` (explicit `kotlin.jvm` imports), so every function stays on the facade `MiscKt`: · common: `capitalizeEveryWord`, `evaluateList(list: Iterable<T>, validator: (T) -> Boolean)`, `profile`, `onException` (public `inline`), `forEveryIndexed`, `forEvery`, `trimIfLongerThan`; · JVM: `String.asURL()`, `read(textFile)`, `Logger.time(...)`. · Owns: the …",
              "hash": "27f79dfdb605"
            }
          },
          {
            "text": "`UserActions.kt` and its commons-io dependency move to the desktop module, in the same package.",
            "ref": "architecture.md#s9-desktop-edge",
            "excerpt": {
              "ref": "architecture.md#s9-desktop-edge",
              "heading": "S9. Desktop edge",
              "paragraph": "Responsibility: everything that drives a desktop: the screen, the mouse and keyboard, the browser and image files, through AWT and commons-io. · Placement: built in the single module's JVM source set (`UserActions.kt`, facade `UserActionsKt`). `module-split` moves it to the `GeneralTools-desktop` module (S14), in the unchanged package `com.spartanlabs.generaltools`, so its facade keeps its name and every caller's import and every linked call site stay valid. · Owns: `implementation(commons-io)`, the only place that dependency is visible, and the explicit `java.awt.Rectangle` import, which …",
              "hash": "b0b544c5e6ac"
            }
          },
          {
            "text": "The desktop module depends on the core module in API scope.",
            "ref": "architecture.md#s14-module-layout-and-published-shape",
            "excerpt": {
              "ref": "architecture.md#s14-module-layout-and-published-shape",
              "heading": "S14. Module layout and published shape",
              "paragraph": "Responsibility: decide which code ships in which artifact, how the artifacts depend on each other, and what a consumer's build resolves. · Placement: three Gradle modules, each in a folder named after it, each project named after its artifact; the settings file; each module's own script (`module-split`).",
              "hash": "cebcde00f4d4"
            }
          },
          {
            "text": "The core module's root POM depends on `GeneralTools-core-jvm`, so a plain Maven consumer of `GeneralTools` gets real classes.",
            "ref": "architecture.md#s14-module-layout-and-published-shape",
            "excerpt": {
              "ref": "architecture.md#s14-module-layout-and-published-shape",
              "heading": "S14. Module layout and published shape",
              "paragraph": "Responsibility: decide which code ships in which artifact, how the artifacts depend on each other, and what a consumer's build resolves. · Placement: three Gradle modules, each in a folder named after it, each project named after its artifact; the settings file; each module's own script (`module-split`).",
              "hash": "cebcde00f4d4"
            }
          },
          {
            "text": "The core JVM variant and the desktop module publish a constraint that raises any `GeneralTools` in a Gradle build to their own version.",
            "ref": "architecture.md#s14-module-layout-and-published-shape",
            "excerpt": {
              "ref": "architecture.md#s14-module-layout-and-published-shape",
              "heading": "S14. Module layout and published shape",
              "paragraph": "Responsibility: decide which code ships in which artifact, how the artifacts depend on each other, and what a consumer's build resolves. · Placement: three Gradle modules, each in a folder named after it, each project named after its artifact; the settings file; each module's own script (`module-split`).",
              "hash": "cebcde00f4d4"
            }
          },
          {
            "text": "The core JVM jar and the desktop jar carry the `Automatic-Module-Name` entries `com.spartanlabs.generaltools.core` and `com.spartanlabs.generaltools.desktop`.",
            "ref": "architecture.md#s14-module-layout-and-published-shape",
            "excerpt": {
              "ref": "architecture.md#s14-module-layout-and-published-shape",
              "heading": "S14. Module layout and published shape",
              "paragraph": "Responsibility: decide which code ships in which artifact, how the artifacts depend on each other, and what a consumer's build resolves. · Placement: three Gradle modules, each in a folder named after it, each project named after its artifact; the settings file; each module's own script (`module-split`).",
              "hash": "cebcde00f4d4"
            }
          },
          {
            "text": "The root project takes its own name, `GeneralTools-build`, so the umbrella is the only project named `GeneralTools`.",
            "ref": "architecture.md#s14-module-layout-and-published-shape",
            "excerpt": {
              "ref": "architecture.md#s14-module-layout-and-published-shape",
              "heading": "S14. Module layout and published shape",
              "paragraph": "Responsibility: decide which code ships in which artifact, how the artifacts depend on each other, and what a consumer's build resolves. · Placement: three Gradle modules, each in a folder named after it, each project named after its artifact; the settings file; each module's own script (`module-split`).",
              "hash": "cebcde00f4d4"
            }
          },
          {
            "text": "Each module commits its own API dumps, and their union is compared with the 2.2.0 baseline.",
            "ref": "architecture.md#113-break-ledger-and-proof",
            "excerpt": {
              "ref": "architecture.md#113-break-ledger-and-proof",
              "heading": "11.3 Break ledger and proof",
              "paragraph": "The ledger. Rows are the differences from the committed 2.2.0 baseline in the plugin's listing, the built unit that landed them, and the proof for what the dump cannot show. The build confirmed them: at `29dd4ff` the JVM dump differs from the baseline by exactly these rows.",
              "hash": "c0522f426e0a"
            }
          },
          {
            "text": "A Central-bound task of any one module uploads all three modules, and a check fails an invocation that would leave one out.",
            "ref": "architecture.md#s16-publication-proof-and-release-set",
            "excerpt": {
              "ref": "architecture.md#s16-publication-proof-and-release-set",
              "heading": "S16. Publication proof and release set",
              "paragraph": "Responsibility: prove the published shape before anything is uploaded, and make an upload hold the whole set or nothing. · Placement: the publishing convention and the root script. The comparison is a procedure, not a task, and every remaining unit that touches the build runs it, from `kotlin-logging-version` on. `convention-plugins` adds the rehearsal repository; `module-split` adds the release set and the component-set assertion; `release` runs the whole (section 11.4). · Owns: · the publication comparison: the generated POM and Gradle module file of every publication, built at one checkout …",
              "hash": "47a4d7c418e6"
            }
          },
          {
            "text": "The `.gitattributes` rule moves to the module dump folders, and its comment says that `checkKotlinAbi` compares lines.",
            "ref": "architecture.md#81-this-repository",
            "excerpt": {
              "ref": "architecture.md#81-this-repository",
              "heading": "8.1 This repository",
              "paragraph": "Build files. The one root script becomes a catalog (S11), a `build-logic` build (S12), a root aggregator script, and one script per module that holds only what is the module's own. `gradle.properties` gains the group, the one version and Dokka's plugin mode. `settings.gradle.kts` includes `build-logic` and the three modules, gives the root project its own name, and loses the toolchain resolver. The Gradle wrapper is untouched. · CI (`.github/workflows/Build.yml`). No change. `./gradlew build` already means `check` on every project, so it runs each module's tests, `checkKotlinAbi`, …",
              "hash": "a2260274536c"
            }
          }
        ],
        "defense": "The one unit that changes coordinates. It starts from a build whose versions, conventions and floor are already in place, so its comparison shows the split and nothing else: the same classes and the same dump lines, in two jars, and a rehearsal publication that passes the component-set assertion.",
        "tests": [
          "The desktop tests move to the desktop module, with their own `logback-test.xml` and capture helper; `verifyJavaFloor` passes on all three modules"
        ],
        "risks": [
          "The split package: the core JVM jar and the desktop jar cannot be resolved together on the Java module path; each works alone under its `Automatic-Module-Name`, and no such consumer is known",
          "The desktop module's Kotlin floor: a 2.4 stdlib requirement in its published files would stop Kotlin 2.2.0 and 2.1.20 consumers, so the generated files are read for it",
          "Mixed graphs with `GeneralTools:2.2.0`: a published `gametools` fails at run time beside 3.0.0, and a Maven build that declares only a new artifact holds two copies of every class until it excludes the old one",
          "The publishing plugin's behaviour for several modules in one deployment and for a source-less module is read from its source"
        ],
        "source": "architecture.md §11.2, unit 6",
        "link": "architecture.md#112-remaining-units-and-landing-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Not started; maps to the existing issue #21, with #17 folded in."
      }
    },
    {
      "id": "built-units-review",
      "group": "Remaining units",
      "name": "Review of the seven built units",
      "system": "test-suite",
      "where": "the built units' code, tests and KDoc at their final paths",
      "unit": {
        "n": 7,
        "slug": "built-units-review",
        "blockedBy": [
          21
        ],
        "issue": 30,
        "dates": {
          "created": "2026-11-23",
          "landed": null
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "The design requires the seven built units to be reviewed before the release, and that review is still to do: their tests against the named test sets, their code against their plans, and their KDoc and comments against the documentation standard. No change record names their ten breaks and additions.",
        "evidence": [
          "`architecture.md` §2, requirement 16 — the review of the built units, after the module split and before the release",
          "`CHANGELOG.md` — absent at the baseline"
        ],
        "source": "architecture.md",
        "link": "architecture.md#2-requirements"
      },
      "options": [
        {
          "id": "review-unit",
          "name": "A review unit of its own, after the module split and before the release, fixing what it finds and adding the built units' CHANGELOG entries",
          "verdict": "accepted",
          "why": "The review reads the code at the paths it ships from, and its fixes land before anything is rehearsed; a fix that would need a break outside the break set becomes a follow-up.",
          "source": "architecture.md §11.2",
          "link": "architecture.md#112-remaining-units-and-landing-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The seven built units are reviewed at their final paths: their tests against the named test sets, their code against their plans, and their documentation against the documentation standard.",
            "ref": "architecture.md#112-remaining-units-and-landing-order",
            "excerpt": {
              "ref": "architecture.md#112-remaining-units-and-landing-order",
              "heading": "11.2 Remaining units and landing order",
              "paragraph": "Eight units remain. Each is a sub-issue of #7, branches from the integration branch and lands into it through its own pull request (A13), and is planned in its own folder, `docs/plans/7-kotlin-multiplatform/<number>-<slug>/`. Six map to an existing issue; the review and the release need an issue each before they are planned.",
              "hash": "84ef95ae1d23"
            }
          },
          {
            "text": "What the review finds is fixed before the release.",
            "ref": "architecture.md#112-remaining-units-and-landing-order",
            "excerpt": {
              "ref": "architecture.md#112-remaining-units-and-landing-order",
              "heading": "11.2 Remaining units and landing order",
              "paragraph": "Eight units remain. Each is a sub-issue of #7, branches from the integration branch and lands into it through its own pull request (A13), and is planned in its own folder, `docs/plans/7-kotlin-multiplatform/<number>-<slug>/`. Six map to an existing issue; the review and the release need an issue each before they are planned.",
              "hash": "84ef95ae1d23"
            }
          },
          {
            "text": "A fix that would need a break outside the 3.0.0 break set is not made in 3.0.0 and becomes a follow-up issue.",
            "ref": "architecture.md#112-remaining-units-and-landing-order",
            "excerpt": {
              "ref": "architecture.md#112-remaining-units-and-landing-order",
              "heading": "11.2 Remaining units and landing order",
              "paragraph": "Eight units remain. Each is a sub-issue of #7, branches from the integration branch and lands into it through its own pull request (A13), and is planned in its own folder, `docs/plans/7-kotlin-multiplatform/<number>-<slug>/`. Six map to an existing issue; the review and the release need an issue each before they are planned.",
              "hash": "84ef95ae1d23"
            }
          },
          {
            "text": "The unit adds the CHANGELOG entries for the ten breaks and the additions.",
            "ref": "architecture.md#81-this-repository",
            "excerpt": {
              "ref": "architecture.md#81-this-repository",
              "heading": "8.1 This repository",
              "paragraph": "Build files. The one root script becomes a catalog (S11), a `build-logic` build (S12), a root aggregator script, and one script per module that holds only what is the module's own. `gradle.properties` gains the group, the one version and Dokka's plugin mode. `settings.gradle.kts` includes `build-logic` and the three modules, gives the root project its own name, and loses the toolchain resolver. The Gradle wrapper is untouched. · CI (`.github/workflows/Build.yml`). No change. `./gradlew build` already means `check` on every project, so it runs each module's tests, `checkKotlinAbi`, …",
              "hash": "a2260274536c"
            }
          }
        ],
        "defense": "Review and fixes of code already built, read at the paths it ships from, with no new feature; its fixes land before anything is rehearsed.",
        "tests": [
          "The whole suite audited against the named test sets"
        ],
        "risks": [
          "A fix that changes a dump line becomes a ledger row with a migration note; one that would need a break outside the break set waits for a later release as a follow-up issue"
        ],
        "source": "architecture.md §11.2, unit 7",
        "link": "architecture.md#112-remaining-units-and-landing-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #30; its run has not started. It starts once #21 has landed."
      }
    },
    {
      "id": "release",
      "group": "Release",
      "name": "Release 3.0.0",
      "system": "publication-proof-and-release-set",
      "where": "master, Maven Central",
      "unit": {
        "n": 8,
        "slug": "release",
        "blockedBy": [
          26,
          20,
          24,
          25,
          23,
          21,
          30
        ],
        "issue": 31,
        "dates": {
          "created": "2026-11-23",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "3.0.0 is not released: `master` stays at the released 2.2.0 until the release landing. The README describes a hand-run, staged release that this repository no longer uses.",
        "evidence": [
          "`architecture.md`, Baseline — `master` stays at the released `2.2.0` until the release landing",
          "`README.md:103-119` — the manual, staged release"
        ],
        "source": "architecture.md",
        "link": "architecture.md#114-release-in-detail"
      },
      "options": [
        {
          "id": "standing-release",
          "name": "The standing automatic release at the release landing, after a rehearsal publication of the exact tree, the component-set assertion and the smoke matrix",
          "verdict": "accepted",
          "why": "Everything that can fail runs before the landing, against the tree that lands; one invocation uploads and publishes the six components as one deployment.",
          "source": "architecture.md §11.4",
          "link": "architecture.md#114-release-in-detail"
        },
        {
          "id": "staged-upload",
          "name": "A staged upload, tested through the Portal before pressing Publish",
          "verdict": "declined",
          "why": "It needs a hand-run release, and this repository's release is the standing automatic one; a failed validation publishes nothing, and the rehearsal of the same tree covers a valid but wrong artifact.",
          "wins": "If the repository released by hand.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "pre-release",
          "name": "A `0.x` or pre-release version for the smoke test",
          "verdict": "declined",
          "why": "A published pre-release is permanent and its bytes differ from the release.",
          "wins": "If Central allowed deleting a version.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "numbered",
        "statements": [
          {
            "text": "The MyGameTools migration builds against this repository in a scratch clone before anything is published.",
            "ref": "architecture.md#114-release-in-detail",
            "excerpt": {
              "ref": "architecture.md#114-release-in-detail",
              "heading": "11.4 `release` in detail",
              "paragraph": "The unit has no feature code. It proves the tree that will land, finishes the documents that describe it, and then lands it. The smoke project and the MyGameTools clone live outside the repository and are discarded afterwards.",
              "hash": "05f2169dfd2f"
            }
          },
          {
            "text": "A file-repository publication of the exact tree that lands is checked to hold exactly the six components, with their published shape.",
            "ref": "architecture.md#114-release-in-detail",
            "excerpt": {
              "ref": "architecture.md#114-release-in-detail",
              "heading": "11.4 `release` in detail",
              "paragraph": "The unit has no feature code. It proves the tree that will land, finishes the documents that describe it, and then lands it. The smoke project and the MyGameTools clone live outside the repository and are discarded afterwards.",
              "hash": "05f2169dfd2f"
            }
          },
          {
            "text": "The consumer smoke matrix resolves and compiles against that publication, mixed builds with `gametools` 5.1.0 included.",
            "ref": "architecture.md#114-release-in-detail",
            "excerpt": {
              "ref": "architecture.md#114-release-in-detail",
              "heading": "11.4 `release` in detail",
              "paragraph": "The unit has no feature code. It proves the tree that will land, finishes the documents that describe it, and then lands it. The smoke project and the MyGameTools clone live outside the repository and are discarded afterwards.",
              "hash": "05f2169dfd2f"
            }
          },
          {
            "text": "The README's Releasing section, the migration notes and the CHANGELOG's `[3.0.0]` section are finished in the last landing into the integration branch.",
            "ref": "architecture.md#114-release-in-detail",
            "excerpt": {
              "ref": "architecture.md#114-release-in-detail",
              "heading": "11.4 `release` in detail",
              "paragraph": "The unit has no feature code. It proves the tree that will land, finishes the documents that describe it, and then lands it. The smoke project and the MyGameTools clone live outside the repository and are discarded afterwards.",
              "hash": "05f2169dfd2f"
            }
          },
          {
            "text": "`final-implementation.md` is reconciled into the as-built record of the seven built units, and `impact.md` is brought up to date with the build.",
            "ref": "architecture.md#114-release-in-detail",
            "excerpt": {
              "ref": "architecture.md#114-release-in-detail",
              "heading": "11.4 `release` in detail",
              "paragraph": "The unit has no feature code. It proves the tree that will land, finishes the documents that describe it, and then lands it. The smoke project and the MyGameTools clone live outside the repository and are discarded afterwards.",
              "hash": "05f2169dfd2f"
            }
          },
          {
            "text": "The integration branch merges into `master` as the release landing, which the standing automatic release publishes as one release event tagged `3.0.0`.",
            "ref": "architecture.md#114-release-in-detail",
            "excerpt": {
              "ref": "architecture.md#114-release-in-detail",
              "heading": "11.4 `release` in detail",
              "paragraph": "The unit has no feature code. It proves the tree that will land, finishes the documents that describe it, and then lands it. The smoke project and the MyGameTools clone live outside the repository and are discarded afterwards.",
              "hash": "05f2169dfd2f"
            }
          },
          {
            "text": "Issue #8 is closed once 3.0.0 is published, with a comment that states its scope.",
            "ref": "architecture.md#114-release-in-detail",
            "excerpt": {
              "ref": "architecture.md#114-release-in-detail",
              "heading": "11.4 `release` in detail",
              "paragraph": "The unit has no feature code. It proves the tree that will land, finishes the documents that describe it, and then lands it. The smoke project and the MyGameTools clone live outside the repository and are discarded afterwards.",
              "hash": "05f2169dfd2f"
            }
          }
        ],
        "defense": "Operational, with no feature code. The release is irreversible, so everything that can fail runs before the release landing, against the tree that lands, and what cannot run before it, the Portal, fails closed.",
        "tests": [
          "The smoke matrix, resolved from the rehearsal repository: Kotlin 2.2.0 and 2.1.20 JVM projects on JDK 17, a Kotlin 2.4 multiplatform project, a plain Maven project, mixed builds with `gametools` 5.1.0, and the smoke sources for what no dump shows"
        ],
        "risks": [
          "Release-set completeness: an upload holding the umbrella without the modules it depends on could never be withdrawn; the release set, the dry run and the component-set assertion guard it",
          "The Portal's validation of the five artifact names new in the namespace is not rehearsed; a failed validation publishes nothing, so the cost is a second attempt",
          "Release timing: Central releases are budgeted per calendar month in the shared namespace; the gate checks for room before the landing",
          "A long-lived integration branch: a change on `master` that touches the build or the sources reopens the rehearsal"
        ],
        "source": "architecture.md §11.4",
        "link": "architecture.md#114-release-in-detail"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #31; its run has not started. It starts once #26, #20, #24, #25, #23, #21 and #30 have landed."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "3.0.0 is a major release of GeneralTools as three artifacts at one version: the multiplatform `GeneralTools-core`, the JVM `GeneralTools-desktop` and the `GeneralTools` umbrella over both, which keeps 2.x consumers' coordinate. It breaks source and binary compatibility by the ten listed breaks: MyGameTools must migrate before it builds on 3.0.0, and no published `gametools` runs beside it. It lowers the JDK a consumer needs to 17 and opens the library to `js` and `wasmJs`.",
    "release": {
      "bump": "none",
      "version": null,
      "note": "The tracking plan moves no version itself: `3.0.0`, a major, is already set on the integration branch, and the release unit publishes it once, at the release landing."
    },
    "none": null,
    "downstream": [
      {
        "who": "MyGameTools",
        "kind": "consumer",
        "effect": "breaking",
        "summary": "Keeps its coordinate: `GeneralTools:3.0.0` resolves to the umbrella and through it to the core JVM jar and the desktop jar. It does not compile until migrated: 39 lines in 14 files name `Square`, and `VisibleObject` assigns `area.dimensions`. Its in-place `Point` and `Dimensions` mutations and its `Color(...)` calls keep compiling.",
        "system": null,
        "link": "impact.md#1-who-is-affected"
      },
      {
        "who": "MyGameClient",
        "kind": "consumer",
        "effect": "none",
        "compat": "notable",
        "summary": "Unaffected until it moves to a MyGameTools release built on 3.0.0; then 27 lines in 8 files follow the rename.",
        "system": null,
        "link": "impact.md#1-who-is-affected"
      },
      {
        "who": "Builds that resolve a published `gametools` beside a 3.0.0 artifact",
        "kind": "consumer",
        "effect": "breaking",
        "summary": "Every published `gametools` references `Square`: with one copy of the classes it fails with `NoClassDefFoundError` at the first `new Square`. A Maven build that declares only `GeneralTools-core` or `GeneralTools-desktop` beside `GeneralTools` 2.2.0 holds two copies of every class until it excludes the old one.",
        "system": null,
        "link": "impact.md#33-consumers-binary"
      },
      {
        "who": "Plain Maven consumers of `GeneralTools`",
        "kind": "consumer",
        "effect": "additive",
        "summary": "They keep their declaration and get real classes: the umbrella depends on the core and desktop modules, and the core's root POM points at `GeneralTools-core-jvm` (#17).",
        "system": null,
        "link": "impact.md#1-who-is-affected"
      },
      {
        "who": "Consumers on JDK 17 to 22",
        "kind": "consumer",
        "effect": "additive",
        "summary": "They can resolve and run 3.0.0: every JVM artifact is bytecode 17 and declares `org.gradle.jvm.version` 17, where 2.2.0 needed JDK 23.",
        "system": null,
        "link": "impact.md#34-platform-floors"
      },
      {
        "who": "JS and Wasm consumers",
        "kind": "consumer",
        "effect": "additive",
        "summary": "The library is usable from `js` and `wasmJs` through `GeneralTools-core`, on Kotlin 2.4 or newer; Kotlin/Wasm is Beta, so the web artifacts carry a weaker practical promise than the JVM ones. The umbrella is JVM-only.",
        "system": null,
        "link": "impact.md#34-platform-floors"
      },
      {
        "who": "Consumers on the Java module path",
        "kind": "consumer",
        "effect": "behaviour",
        "summary": "A new limit: the core JVM jar and the desktop jar share a package, so they cannot be resolved together there; each works alone under its `Automatic-Module-Name`. No such consumer is known.",
        "system": null,
        "link": "impact.md#1-who-is-affected"
      },
      {
        "who": "`GeneralTools-core`, its three target artifacts and `GeneralTools-desktop`",
        "kind": "artifact",
        "effect": "additive",
        "summary": "Five components new in the namespace, published with the umbrella as one deployment of six at `3.0.0`.",
        "system": null,
        "link": "architecture.md#113-break-ledger-and-proof"
      },
      {
        "who": "MyGameServer, WebTools and SpartanGraphics",
        "kind": "repository",
        "effect": "none",
        "summary": "Nothing changes for them. SpartanGraphics would declare `GeneralTools-core` in its common code if it adopts the library.",
        "system": null,
        "link": "impact.md#1-who-is-affected"
      }
    ],
    "adaptation": [
      {
        "who": "MyGameTools",
        "need": "required",
        "compat": "breaking",
        "summary": "About 17 files and 45 lines: the rename in 14 files, `area.dimensions = value` becoming `area.dimensions.setTo(value)`, the dependency line with its unchanged coordinate. `Square` is in its public API, so the migration is a major release for its own consumers.",
        "system": null,
        "link": "impact.md#32-consumers-source"
      },
      {
        "who": "MyGameClient",
        "need": "required",
        "compat": "breaking",
        "summary": "After MyGameTools releases on 3.0.0, its 27 lines in 8 files follow the rename, and its `Portrait` builds the subject's `Color` with `Color.of`, so a bad network value is clamped instead of throwing.",
        "system": null,
        "link": "impact.md#32-consumers-source"
      },
      {
        "who": "Maven builds that declare a new artifact beside `GeneralTools` 2.2.0",
        "need": "required",
        "compat": "breaking",
        "summary": "They exclude `GeneralTools` 2.2.0, as the migration notes show, or they hold two copies of every class.",
        "system": null,
        "link": "impact.md#33-consumers-binary"
      },
      {
        "who": "Common code and web consumers",
        "need": "optional",
        "summary": "They declare `GeneralTools-core`; the `GeneralTools` umbrella serves JVM builds only.",
        "system": null,
        "link": "impact.md#1-who-is-affected"
      },
      {
        "who": "Files that import the arithmetic operators",
        "need": "optional",
        "summary": "Importing `com.spartanlabs.geometry.arithmetic` opts a file in, at the accepted costs: compound assignments on its `var` holders stop compiling there. A file that does not import it behaves as in 2.x.",
        "system": null,
        "link": "architecture.md#12-risks-at-the-systems-level"
      }
    ],
    "api": [
      {
        "surface": "The published artifacts",
        "change": "changed",
        "tier": "stable-core",
        "compat": "breaking",
        "summary": "The library is multiplatform and split into `GeneralTools-core` and `GeneralTools-desktop`; `GeneralTools` 3.0.0 is an umbrella over both, so its consumers keep their coordinate (break 1).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`TwoDoubles` subclassing",
        "change": "changed",
        "tier": "experimental",
        "compat": "breaking",
        "summary": "`TwoDoubles` is no longer `sealed`; subclassing it is Experimental behind an ERROR-level opt-in, and an exhaustive `when` over it needs an `else` (break 2).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`TwoDoubles.divideBy`",
        "change": "changed",
        "tier": "stable-core",
        "compat": "breaking",
        "summary": "Divides in place and returns `Result<Unit>` instead of throwing; a zero divisor leaves the value unchanged and is reported at WARN (break 3).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`evaluateList`",
        "change": "changed",
        "tier": "stable-core",
        "compat": "breaking",
        "summary": "Takes `(T) -> Boolean`, is not `inline`, and lives in common code (break 4).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`com.spartanlabs.logging`",
        "change": "removed",
        "tier": null,
        "summary": "The package is deleted; no repository uses it (break 5).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`Square`",
        "change": "removed",
        "tier": "stable-core",
        "summary": "Renamed `Rectangle`, with `val` references; `toSquare()` becomes `toRectangle()` (break 6).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`TwoDoubles` equality",
        "change": "changed",
        "tier": "stable-core",
        "compat": "breaking",
        "summary": "Equality becomes lawful: NaN equals NaN, `-0.0` hashes like `0.0`, and `equals` and `hashCode` are final (break 7).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`Color` constructor",
        "change": "changed",
        "tier": "stable-core",
        "compat": "breaking",
        "summary": "The public constructor validates its channels; `Color.of` clamps (break 8).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`trimIfLongerThan`",
        "change": "changed",
        "tier": "stable-core",
        "compat": "breaking",
        "summary": "Throws `IndexOutOfBoundsException` for a negative length on every platform (break 9).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`capitalizeEveryWord`",
        "change": "changed",
        "tier": "stable-core",
        "compat": "breaking",
        "summary": "Stops dropping commas that are part of its input (break 10).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`ImmutableRectangle` and `Rectangle.toImmutable()`",
        "change": "added",
        "tier": "stable-core",
        "summary": "An immutable box copy, so a library can hand out a box its callers cannot mutate (#8).",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`AxisAlignedBox` accessors and operators",
        "change": "added",
        "tier": "stable-core",
        "summary": "Six allocation-free primitive accessors with default bodies, `contains` as an operator, destructuring and `Point.unaryMinus`.",
        "system": null,
        "link": "architecture.md#2-requirements"
      },
      {
        "surface": "`com.spartanlabs.geometry.arithmetic`",
        "change": "added",
        "tier": "supported-extension",
        "summary": "`plus`, `minus`, `times` and `div` for `Point` and `Dimensions`, available to a file that imports them, with the `SupportedExtension` annotation that marks the tier.",
        "system": null,
        "link": "architecture.md#9-extension-and-stability"
      }
    ],
    "conversion": [
      {
        "what": "Keep the dependency on `GeneralTools` and move it to `3.0.0`; common code and web targets declare `GeneralTools-core` instead.",
        "link": "impact.md#1-who-is-affected"
      },
      {
        "what": "Rename `Square` to `Rectangle` and `toSquare()` to `toRectangle()`.",
        "link": "impact.md#32-consumers-source"
      },
      {
        "what": "Replace an assignment of a box's `dimensions` with `setTo(...)`, which copies the values rather than adopting the instance.",
        "link": "impact.md#32-consumers-source"
      },
      {
        "what": "Build a `Color` from untrusted values with `Color.of`, which clamps, since the constructor now throws.",
        "link": "impact.md#32-consumers-source"
      },
      {
        "what": "In a Maven build that declares a new artifact beside a published `gametools`, exclude `GeneralTools` 2.2.0.",
        "link": "impact.md#33-consumers-binary"
      }
    ],
    "source": "impact.md",
    "link": "impact.md",
    "units": [
      {
        "unit": "kotlin-logging-version",
        "basis": "as-built",
        "summary": "An internal dependency moves: kotlin-logging 8.0.7 in place of 8.0.4, in the runtime variants and runtime-scope POM entries only, with no public API change. Both API dumps and the Yarn lock are unchanged, and of the published files only six version lines differ: the jars and klibs are byte-identical.",
        "release": {
          "bump": "none",
          "version": null,
          "note": "No version moves: `3.0.0` stays unreleased on the integration branch, and the CHANGELOG entry waits under `[Unreleased]` for the release."
        },
        "source": "26-kotlin-logging-version/final-implementation.md",
        "link": "26-kotlin-logging-version/final-implementation.md#3-measurements",
        "changes": []
      },
      {
        "unit": "jvm-logging",
        "basis": "as-built",
        "summary": "No public declaration changes and both API dumps stay as committed. A consumer's backend receives the same events from `asURL`, `read` and `UserActions`, with the same logger names, levels, formatted messages and caller frames; only the event's unformatted message and argument array change shape, and a program that uses only these functions now prints kotlin-logging's startup line once. Of the published files only the `jvm` module file differs, in the size and digests of the JVM jar and its sources jar.",
        "release": {
          "bump": "none",
          "version": null,
          "note": "No version moves: `3.0.0` stays unreleased on the integration branch, and the CHANGELOG entry waits under `[Unreleased]` for the release."
        },
        "source": "20-jvm-logging/final-implementation.md",
        "link": "20-jvm-logging/final-implementation.md#3-measurements",
        "changes": [
          {
            "what": "New KDoc on the nine public functions that log and on `Logger.time`, which `built-units-review` (#30) audits from and `convention-plugins` (#25) runs Dokka over",
            "why": "The KDoc of the two sources was written out with the change, a deviation from the plan, which changed only the loggers, their imports and the call lines",
            "when": "#20 landing",
            "ref": "20-jvm-logging/final-implementation.md#the-kdoc-of-the-two-sources"
          }
        ]
      },
      {
        "unit": "version-catalog",
        "basis": "as-built",
        "summary": "No published file, resolved dependency or API dump changes, and no version moves: the build's seven dependency and plugin versions live in `gradle/libs.versions.toml`, which the later build units read by its entry names. Every POM and module file, the jars and klibs with them, is byte-identical.",
        "release": {
          "bump": "none",
          "version": null,
          "note": "No version moves: `3.0.0` stays unreleased on the integration branch, and the CHANGELOG entry waits under `[Unreleased]` for the release."
        },
        "source": "24-version-catalog/final-implementation.md",
        "link": "24-version-catalog/final-implementation.md#3-measurements",
        "changes": []
      },
      {
        "unit": "convention-plugins",
        "basis": "plan",
        "summary": "Step 1 moves the shared build configuration into three convention plugins in an included `build-logic` build, the group and the version into `gradle.properties`, with every POM and module file byte-identical and both API dumps unchanged. Step 2 fills the four javadoc jars with Dokka's pages under `failOnWarning`, the only published files that change, and adds a signed rehearsal repository that uploads nothing.",
        "release": {
          "bump": "none",
          "version": null,
          "note": "No version moves: `3.0.0` stays unreleased on the integration branch, and the two CHANGELOG entries wait under `[Unreleased]`."
        },
        "source": "25-convention-plugins/consequences.md",
        "link": "25-convention-plugins/consequences.md#published-artifacts",
        "changes": []
      }
    ],
    "changes": [
      {
        "unit": "kotlin-logging-version",
        "when": "#26 landing",
        "none": true,
        "why": "It moved an internal, runtime-only dependency as the adoption table planned it: no consumer's coordinate, API surface, adaptation or conversion step changed, and no version moved.",
        "ref": "impact.md#51-unit-1-kotlin-logging-version-26"
      },
      {
        "unit": "jvm-logging",
        "when": "#20 landing",
        "what": "The `jvm` publication's module file differs in the size and digests of the JVM jar and of its sources jar",
        "why": "The architecture expected this unit to leave the publication files unchanged, but the module file lists each jar's size and digests, and two classes and two sources changed. No POM, dependency, variant or attribute line moved, and the other publications are byte-identical.",
        "ref": "impact.md#52-unit-2-jvm-logging-20"
      },
      {
        "unit": "jvm-logging",
        "when": "#20 landing",
        "what": "For the thirteen log calls of `MiscJvm.kt` and `UserActions.kt`, an event's `getMessage()` holds the rendered text and its `getArgumentArray()` is `null`",
        "why": "The calls are now kotlin-logging lambda calls. Logger names, levels, formatted messages and caller frames are as they were, so the standard patterns and a JSON `message` field see no difference; an appender or encoder that reads the template or the arguments does. The 3.0.0 migration notes do not name it.",
        "ref": "20-jvm-logging/consequences.md#known-gaps"
      },
      {
        "unit": "version-catalog",
        "when": "#24 landing",
        "none": true,
        "why": "It moved the build's versions into a catalog as the adoption table planned it: no consumer's coordinate, published file, API surface, adaptation or conversion step changed, and no version moved.",
        "ref": "impact.md#53-unit-3-version-catalog-24"
      }
    ]
  },
  "tests": null,
  "roadmap": null,
  "followUps": [
    {
      "issue": 11,
      "title": "Make EPSILON a parameter of the geometry functions that use it",
      "note": "Additive overloads defaulting to `EPSILON`, in a minor release after 3.0.0."
    },
    {
      "issue": 12,
      "title": "Add a compile-fail test for TwoDoubles' subclassing opt-in",
      "note": "A Gradle TestKit compile-fail test, in a minor release after 3.0.0; the same harness can hold the arithmetic package's `+=` ambiguity, which only the release's smoke project checks."
    },
    {
      "issue": 13,
      "title": "Add toImmutable() for every AxisAlignedBox",
      "note": "So a consumer can hand out a `CenteredBox` without converting it first; 3.0.0 gives `toImmutable()` to `Rectangle` only."
    },
    {
      "issue": 14,
      "title": "Add a screenshotArea overload that takes an AxisAlignedBox",
      "note": "In `UserActions`, in `GeneralTools-desktop`, whose API dependency on the core already brings that type."
    },
    {
      "issue": 15,
      "title": "Add immutable counterparts for Point and Segment",
      "note": "The part of #8 that 3.0.0 leaves to a later release: `Point` and `Dimensions` stay mutable."
    },
    {
      "issue": 16,
      "title": "Add a Color factory that returns a Result",
      "note": "Beside the validating constructor that 3.0.0 introduces."
    },
    {
      "issue": 18,
      "title": "Cache Node and Yarn downloads in CI",
      "note": "CI downloads both on every run since the web targets were added."
    },
    {
      "issue": 19,
      "title": "Generate API docs with Dokka: javadoc jar and GitHub Pages site",
      "note": "After 3.0.0 on `master`: the Dokka job in CI, the project site, the Pages workflow and the branding. 3.0.0 ships the Dokka javadoc jars only."
    },
    {
      "issue": 22,
      "title": "Group imports as the Commenting page sets out",
      "note": "After 3.0.0 on `master`, as one change with no other edit; the files the remaining units add follow the grouping from the start."
    },
    {
      "name": "Device-family modules",
      "note": "`-android` and `-web` modules join beside `GeneralTools-desktop` when those families exist, each a new artifact depending on the core in API scope; neither joins the JVM-only umbrella."
    },
    {
      "name": "The TwoDoubles subclassing seam graduates",
      "note": "From Experimental to Supported Extension once a consumer builds on it; that release's notes record the promotion."
    }
  ],
  "documents": [
    {
      "label": "Issue #7",
      "path": "https://github.com/SpartanLaboratories/GeneralTools/issues/7",
      "note": "the request: Color and geometry usable from common code, published as a multiplatform library"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the topic-by-topic summary and its verification; thirteen findings files beside it, among them the build and Kotlin compatibility, Maven Central publishing, kotlin-logging, cross-platform parity, the geometry models and the downstream impact, and, for the amendment, the published shape after the module split, the build's convention plugins and version catalog, and the Java floor of the JVM target"
    },
    {
      "label": "Architecture",
      "path": "architecture.md",
      "note": "the amended design: requirements (§2), the baseline (§3), the sixteen systems (§6), alternatives (§10), the seven built units and the eight remaining units in landing order (§11), the release in detail (§11.4), risks (§12)"
    },
    {
      "label": "plan-kmp-build.md",
      "path": "plan-kmp-build.md",
      "note": "built unit 1: the multiplatform build, the baseline API dump and the publication"
    },
    {
      "label": "plan-explicit-api.md",
      "path": "plan-explicit-api.md",
      "note": "built unit 2: strict explicit API mode, no API change"
    },
    {
      "label": "plan-logging.md",
      "path": "plan-logging.md",
      "note": "built unit 3: kotlin-logging, the internal failure helper, and the old logging package removed"
    },
    {
      "label": "plan-commonize.md",
      "path": "plan-commonize.md",
      "note": "built unit 4: everything that can be common moved to common code, the tests sorted into their sets"
    },
    {
      "label": "plan-two-doubles.md",
      "path": "plan-two-doubles.md",
      "note": "built unit 5: the value core's breaks and the import-gated arithmetic"
    },
    {
      "label": "plan-box-model.md",
      "path": "plan-box-model.md",
      "note": "built unit 6: `Square` renamed `Rectangle`, the box accessors and `ImmutableRectangle` (#8)"
    },
    {
      "label": "plan-generaltools-breaks.md",
      "path": "plan-generaltools-breaks.md",
      "note": "built unit 7: the `Misc` and `Color` breaks"
    },
    {
      "label": "final-implementation.md",
      "path": "final-implementation.md",
      "note": "the deviations and observations recorded unit by unit as the seven built units were built; reconciled into the as-built record in the release unit"
    },
    {
      "label": "impact.md",
      "path": "impact.md",
      "note": "the consequences as planned: who is affected, adoption in this repository, the blast radius, the platform floors and the follow-ups"
    },
    {
      "label": "Superseded architecture",
      "path": "superseded/architecture-2026-11-22.md",
      "note": "the design the amended architecture replaces"
    },
    {
      "label": "Superseded release plan",
      "path": "superseded/plan-release-2026-11-22.md",
      "note": "the earlier plan of the release unit, a staged hand-run release, replaced by the amended architecture's release unit"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The halt of 2026-11-22 02:47:08 UTC is reworded in its trail entry: The halt put seven questions and one decision on the recommended changes, eight entries in all; its text said five. The passage now reads \"The answers to seven questions about the rest of 3.0.0\".",
        "when": "2026-11-22",
        "reword": {
          "event": "halted",
          "at": "2026-11-22T02:47:08Z",
          "from": "sha256:f7a3787195f2",
          "to": "sha256:702627191854"
        }
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "failure-and-logging-seam": "../../dashboards/failure-and-logging-seam/index.html",
      "test-suite": "../../dashboards/test-suite/index.html"
    }
  }
}
);
