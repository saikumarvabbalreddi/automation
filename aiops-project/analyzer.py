import os
from google import genai
from google.genai import types

class LogAnalyzer:
    def __init__(self):
        self.client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
        self.model = "gemini-3-flash-preview"

    def analyze(self, log_snippet):
        prompt = f"""
        You are an SRE expert. Analyze the following log snippet and provide:
        1. Root Cause Analysis (RCA)
        2. Suggested Remediation Action
        3. Severity Level (P1-P4)

        LOGS:
        {log_snippet}
        """
        
        response = self.client.models.generate_content(
            model=self.model,
            contents=prompt
        )
        return response.text
