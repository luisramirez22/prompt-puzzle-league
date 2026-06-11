import mimetypes
import os
from pathlib import Path

import oci


SOURCE_DIR = Path(os.environ.get("APP_SOURCE_DIR", "outputs/prompt-puzzle-webapp")).resolve()


def required_env(name: str) -> str:
    value = os.environ.get(name)
    if not value:
        raise SystemExit(f"Missing required environment variable: {name}")
    return value


def content_type_for(path: Path) -> str:
    if path.suffix == ".html":
        return "text/html; charset=utf-8"
    if path.suffix == ".css":
        return "text/css; charset=utf-8"
    if path.suffix == ".js":
        return "application/javascript; charset=utf-8"
    guessed, _ = mimetypes.guess_type(path.name)
    return guessed or "application/octet-stream"


def main() -> None:
    if not SOURCE_DIR.exists():
        raise SystemExit(f"Source directory does not exist: {SOURCE_DIR}")

    config = {
        "user": required_env("OCI_CLI_USER"),
        "tenancy": required_env("OCI_CLI_TENANCY"),
        "fingerprint": required_env("OCI_CLI_FINGERPRINT"),
        "key_file": required_env("OCI_CLI_KEY_FILE"),
        "region": required_env("OCI_CLI_REGION"),
    }
    namespace = required_env("OCI_NAMESPACE")
    bucket = required_env("OCI_BUCKET_NAME")

    client = oci.object_storage.ObjectStorageClient(config)
    uploaded = 0

    for path in sorted(SOURCE_DIR.rglob("*")):
        if not path.is_file():
            continue
        object_name = path.relative_to(SOURCE_DIR).as_posix()
        with path.open("rb") as body:
            client.put_object(
                namespace,
                bucket,
                object_name,
                body,
                content_type=content_type_for(path),
            )
        print(f"uploaded={object_name}")
        uploaded += 1

    public_url = (
        f"https://objectstorage.{config['region']}.oraclecloud.com/"
        f"n/{namespace}/b/{bucket}/o/index.html"
    )
    print(f"uploaded_count={uploaded}")
    print(f"public_url={public_url}")


if __name__ == "__main__":
    main()
