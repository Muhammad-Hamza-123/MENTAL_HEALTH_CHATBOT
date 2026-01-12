import sys
import os
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM

# Step 1: Set Hugging Face model name (instruction-based)
model_name = "tiiuae/falcon-7b-instruct"

# Step 2: Load Hugging Face token from environment (required if model is gated/private)
HUGGINGFACE_TOKEN = os.getenv("HUGGINGFACE_TOKEN")

# Step 3: Load tokenizer and model
tokenizer = AutoTokenizer.from_pretrained(model_name, use_auth_token=HUGGINGFACE_TOKEN)
model = AutoModelForCausalLM.from_pretrained(model_name, device_map="auto", torch_dtype=torch.float16, use_auth_token=HUGGINGFACE_TOKEN)
model.eval()

# Step 4: Read prompt
if len(sys.argv) < 2:
    print("No input provided.")
    sys.exit(1)

prompt = sys.argv[1]

# Step 5: Tokenize and generate response
inputs = tokenizer(prompt, return_tensors="pt").to(model.device)
outputs = model.generate(
    input_ids=inputs["input_ids"],
    attention_mask=inputs["attention_mask"],
    max_new_tokens=200,
    temperature=0.7,
    top_p=0.9,
    do_sample=True
)

response = tokenizer.decode(outputs[0], skip_special_tokens=True)
print(response.encode('utf-8', errors='ignore').decode('utf-8'))
