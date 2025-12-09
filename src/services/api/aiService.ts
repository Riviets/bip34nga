import api from "./api";
import type { AiSearchRequest, AiSearchResponse } from "../../types/ai";

export const aiService = {
  async search(dto: AiSearchRequest): Promise<AiSearchResponse> {
    const url = "http://100.101.123.119:8000/ai/search";

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dto),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const resData: AiSearchResponse = await response.json();

    return resData;
  },
};
