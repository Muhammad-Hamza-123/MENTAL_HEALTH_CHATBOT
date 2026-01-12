from fastapi import FastAPI
from pydantic import BaseModel
from transformers import GPT2LMHeadModel, GPT2Tokenizer
import torch

app = FastAPI()

class ChatRequest(BaseModel):
    message: str

model_path = r"C:\Users\PMYLS\mental-health-chatbot\gpt2-mental-health"
tokenizer = GPT2Tokenizer.from_pretrained(model_path)
model = GPT2LMHeadModel.from_pretrained(model_path)
model.eval()

@app.post("/chat")
def chat(req: ChatRequest):
    # System prompt to guide the bot's behavior
    system_instruction = (
        "You are a kind, supportive, and professional mental health assistant. "
        "Your job is to provide brief, empathetic, and helpful advice."
    )
    
    # Combine with user's message
    prompt = f"{system_instruction}\nUser: {req.message}\nBot:"

    # Tokenize
    inputs = tokenizer(prompt, return_tensors="pt", padding=True, truncation=True, return_attention_mask=True)

    # Generate response
    outputs = model.generate(
        input_ids=inputs["input_ids"],
        attention_mask=inputs["attention_mask"],
        max_new_tokens=100,
        pad_token_id=tokenizer.eos_token_id,
        no_repeat_ngram_size=3,
        do_sample=True,
        top_k=50,
        top_p=0.9,
        temperature=0.7,
        early_stopping=True
    )

    # Decode
    full_output = tokenizer.decode(outputs[0], skip_special_tokens=True)

    # Extract response after 'Bot:'
    response = full_output.split("Bot:")[-1].strip()

    return {"response": response}
