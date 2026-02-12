module.exports = {
  requires: {
    bundle: "ai"
  },
  run: [
    {
      method: "shell.run",
      params: {
        message: [
          // Clone the HF Space into /app
          "git clone https://huggingface.co/spaces/multimodalart/MoDA-fast-talking-head app",
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        message: [
          // Clone the second repository
          "git clone https://github.com/manat0912/Fast-talking-heads.git Fast-talking-heads",
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        message: [
          // Copy files from second repo to first
          "xcopy /E /I /Y Fast-talking-heads\\* app\\",
          "rmdir /S /Q Fast-talking-heads",
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          // Install dependencies
          "pip install gradio",
          "uv tool install hf",
          "git lfs install",
          "hf download multimodalart/MoDA-fast-talking-head --repo-type=space --exclude=*civitai*",
          "uv pip install -r requirements.txt",
        ],
      }
    },
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          venv: "env",
          path: "app"
        }
      }    
    },
    { 
      method: "shell.run",
      params: {
        path: "app/data",
        message: "mkdir models",
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app/data/models",
        message: [
          "git lfs install",
          "git clone --depth 1 https://huggingface.co/cocktailpeanut/antelopev2"
        ]
      }
    },
    {
      method: "notify",
      params: {
        html: "Click the 'start' tab to get started!"
      }
    }
  ]
}