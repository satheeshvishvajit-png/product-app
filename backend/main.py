from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from langchain_ollama import OllamaLLM

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3002","http://localhost:3000","http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

llm = OllamaLLM(model="gemma:2b")

class ProductInput(BaseModel):
    product_name: str
    features: str

@app.get("/")
def root():
    return {"message": "API is running!"}

@app.post("/generate")
def generate(data: ProductInput):
    prompt = f"""
You are an expert e-commerce copywriter.

Product: {data.product_name}
Features: {data.features}

Generate:
1. Catchy Product Title
2. One-line Tagline
3. 3 Benefit-focused bullet points
4. Full product description (80-100 words)
5. 5 SEO Keywords

Write clearly and professionally.
"""
    result = llm.invoke(prompt)
    return {"result": result}