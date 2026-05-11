# ScoreLlama Branch Verification

The latest Brightspace instructions say each enhancement should be created on a new Git branch and committed.

## Branches represented in the included Git bundle

```text
main                       baseline ScoreLlama app
feature-simple-export      simple CSV score report export
feature-advanced-export    advanced modal export workflow
feature-cloud-sharing      cloud/sharing export center
demo-combined              combined final demo used for screenshots/report
```

## Review from bundle

```bash
git clone scorellama-branches.bundle scorellama-review
cd scorellama-review
git branch -a
```

## Notes

The final submitted app is the combined demo so the class can test all features quickly. The branch structure documents the enhancement workflow required by the assignment.
