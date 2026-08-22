import os
from pathlib import Path

from flask import Flask, jsonify, request  # type: ignore[reportMissingImports]
try:
    load_dotenv = __import__("dotenv").load_dotenv
except (ImportError, AttributeError):
    def load_dotenv(path):
        """Load simple KEY=VALUE entries without requiring python-dotenv."""
        env_file = Path(path)
        if not env_file.is_file():
            return False

        for line in env_file.read_text().splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip("'\""))
        return True

from google import genai


# =========================================================
# LOAD ENVIRONMENT VARIABLES
# =========================================================

load_dotenv(Path(__file__).resolve().parent / ".env")


# =========================================================
# GEMINI CONFIGURATION
# =========================================================

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=GEMINI_API_KEY) if GEMINI_API_KEY else None


MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")


# =========================================================
# FLASK APP
# =========================================================

app = Flask(__name__)


@app.after_request
def add_cors_headers(response):

    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"

    return response


# =========================================================
# HOME
# =========================================================

@app.route("/")
def home():

    return jsonify({
        "status": "success",
        "message": "AI Resume Builder backend is running",
        "ai": "Gemini"
    })


# =========================================================
# HEALTH CHECK
# =========================================================

@app.route("/api/health")
def health():

    return jsonify({
        "status": "healthy",
        "gemini": bool(GEMINI_API_KEY)
    })


# =========================================================
# GEMINI HELPER
# =========================================================

def generate_ai_text(prompt):

    try:

        if client is None:
            raise RuntimeError(
                "GEMINI_API_KEY is missing. Add it to backend/.env"
            )

        response = client.models.generate_content(

            model=MODEL_NAME,

            contents=prompt

        )

        text = response.text

        if not text:

            raise RuntimeError(
                "Gemini returned an empty response."
            )

        return text.strip()


    except Exception as error:

        print("Gemini Error:", error)

        raise


# =========================================================
# IMPROVE SUMMARY
# =========================================================

@app.route(
    "/api/improve-summary",
    methods=["POST"]
)
def improve_summary():

    data = request.get_json(
        silent=True
    ) or {}


    summary = data.get(
        "summary",
        ""
    ).strip()


    if not summary:

        return jsonify({
            "error": "Summary is required."
        }), 400


    prompt = f"""
You are a professional resume writer.

Improve the following resume summary.

Rules:

- Make it professional.
- Make it concise.
- Make it ATS-friendly.
- Do not invent qualifications.
- Do not invent work experience.
- Keep the original meaning.
- Use strong professional language.
- Return ONLY the improved summary.
- Maximum 100 words.

Original summary:

{summary}
"""


    try:

        improved = generate_ai_text(prompt)

        return jsonify({

            "success": True,

            "result": improved

        })


    except Exception:

        return jsonify({

            "success": False,

            "error":
                "Gemini could not generate the summary."

        }), 500


# =========================================================
# IMPROVE EXPERIENCE
# =========================================================

@app.route(
    "/api/improve-experience",
    methods=["POST"]
)
def improve_experience():

    data = request.get_json(
        silent=True
    ) or {}


    experience = data.get(
        "experience",
        ""
    ).strip()


    if not experience:

        return jsonify({
            "error":
                "Experience is required."
        }), 400


    prompt = f"""
You are an expert professional resume writer.

Rewrite the following work experience
for a modern ATS-friendly resume.

Rules:

- Do not invent facts.
- Do not add fake achievements.
- Preserve the actual meaning.
- Use strong action verbs.
- Make it professional.
- Make it concise.
- Focus on responsibilities and results.
- Return ONLY the rewritten experience.

Experience:

{experience}
"""


    try:

        improved = generate_ai_text(
            prompt
        )


        return jsonify({

            "success": True,

            "result": improved

        })


    except Exception:

        return jsonify({

            "success": False,

            "error":
                "Gemini could not improve the experience."

        }), 500


# =========================================================
# IMPROVE PROJECT
# =========================================================

@app.route(
    "/api/improve-project",
    methods=["POST"]
)
def improve_project():

    data = request.get_json(
        silent=True
    ) or {}


    project = data.get(
        "project",
        ""
    ).strip()


    if not project:

        return jsonify({

            "error":
                "Project description is required."

        }), 400


    prompt = f"""
You are an expert resume writer
specializing in technical resumes.

Rewrite this project description
for a professional ATS-friendly resume.

Rules:

- Do not invent technologies.
- Do not invent results.
- Do not invent features.
- Keep the facts provided by the user.
- Highlight the purpose of the project.
- Highlight technical work.
- Use strong action verbs.
- Make it concise.
- Return ONLY the improved project description.

Project:

{project}
"""


    try:

        improved = generate_ai_text(
            prompt
        )


        return jsonify({

            "success": True,

            "result": improved

        })


    except Exception:

        return jsonify({

            "success": False,

            "error":
                "Gemini could not improve the project."

        }), 500


# =========================================================
# GENERATE PROFESSIONAL SUMMARY
# =========================================================

@app.route(
    "/api/generate-summary",
    methods=["POST"]
)
def generate_summary():

    data = request.get_json(
        silent=True
    ) or {}


    name = data.get(
        "name",
        ""
    ).strip()


    job_title = data.get(
        "jobTitle",
        ""
    ).strip()


    skills = data.get(
        "skills",
        ""
    ).strip()


    experience = data.get(
        "experience",
        ""
    ).strip()


    education = data.get(
        "education",
        ""
    ).strip()


    prompt = f"""
Create a professional resume summary.

Candidate:
{name}

Target job:
{job_title}

Skills:
{skills}

Experience:
{experience}

Education:
{education}

Rules:

- ATS-friendly.
- Professional.
- Clear.
- Concise.
- Maximum 100 words.
- Do not invent facts.
- Do not claim experience that was not provided.
- Suitable for a modern professional resume.
- Return ONLY the summary.
"""


    try:

        result = generate_ai_text(
            prompt
        )


        return jsonify({

            "success": True,

            "result": result

        })


    except Exception:

        return jsonify({

            "success": False,

            "error":
                "Gemini could not generate the summary."

        }), 500


# =========================================================
# GENERATE RESUME CONTENT
# =========================================================

@app.route(
    "/api/generate-resume",
    methods=["POST"]
)
def generate_resume():

    data = request.get_json(
        silent=True
    ) or {}


    name = data.get(
        "name",
        ""
    ).strip()


    job_title = data.get(
        "jobTitle",
        ""
    ).strip()


    skills = data.get(
        "skills",
        ""
    ).strip()


    education = data.get(
        "education",
        ""
    ).strip()


    experience = data.get(
        "experience",
        ""
    ).strip()


    projects = data.get(
        "projects",
        ""
    ).strip()


    prompt = f"""
You are an expert resume writer.

Create professional resume content
using ONLY the information provided.

Candidate:
{name}

Target Job:
{job_title}

Skills:
{skills}

Education:
{education}

Experience:
{experience}

Projects:
{projects}

Create:

1. Professional Summary
2. Improved Experience
3. Improved Project Description
4. Recommended Skills

Rules:

- Never invent facts.
- Never invent employers.
- Never invent degrees.
- Never invent technologies.
- Never invent achievements.
- Make everything ATS-friendly.
- Use professional language.
- Keep content concise.
- Clearly separate each section.

Return the result in this format:

SUMMARY:
...

EXPERIENCE:
...

PROJECT:
...

SKILLS:
...
"""


    try:

        result = generate_ai_text(
            prompt
        )


        return jsonify({

            "success": True,

            "result": result

        })


    except Exception:

        return jsonify({

            "success": False,

            "error":
                "Gemini could not generate the resume."

        }), 500


# =========================================================
# START SERVER
# =========================================================

if __name__ == "__main__":

    app.run(

        host="127.0.0.1",

        port=5000,

        debug=True

    )