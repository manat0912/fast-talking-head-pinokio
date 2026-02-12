module.exports = {
  run: [
    {
      "method": "shell.run",
      "params": {
        "venv": "{{args.venv}}",
        "path": "{{args.path}}",
        "message": "uv pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu121"
      }
    }
  ]
}