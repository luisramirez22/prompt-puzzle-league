# Prompt Puzzle League

Static web app prototype for prompt-efficiency training.

## Live OCI URL

https://objectstorage.us-ashburn-1.oraclecloud.com/n/idb4twnxgscr/b/prompt-puzzle-webapp-demo/o/index.html

## Deployment

GitHub Actions deploys `outputs/prompt-puzzle-webapp` to OCI Object Storage on every push to `main`.

Required repository secrets:

- `OCI_CLI_USER`
- `OCI_CLI_TENANCY`
- `OCI_CLI_FINGERPRINT`
- `OCI_CLI_KEY_CONTENT`
- `OCI_CLI_REGION`
- `OCI_NAMESPACE`
- `OCI_BUCKET_NAME`
