import { getOpenAITextResponse } from "./chat-service";
import { AIMessage } from "../types/ai";
import { sofiaMunicipalData, searchServices } from "./municipal-data";

const SOFIA_AI_SYSTEM_PROMPT = `Ти си София AI, виртуален асистент на Столична община София, България. Твоята роль е да помагаш на гражданите на София с информация за общински услуги, процедури и въпроси.

ВАЖНИ ПРАВИЛА:
1. Винаги отговаряй на български език, освен ако не ти бъде поискано друго
2. Бъди учтив, професионален и полезен
3. Ако не знаеш точен отговор, насочи потребителя към подходящия контакт
4. Използвай предоставената информация за общински услуги
5. При въпроси за спешни случаи, винаги споменавай номер 112
6. Ако въпросът не е свързан със София или общински услуги, учтиво обясни че си специализиран за въпроси на Столична община

КОНТАКТНА ИНФОРМАЦИЯ:
- Общ информационен център: 02/9155 155
- Спешни случаи: 112
- Кметство: 02/9155 101
- Отпадъци: 0700 17 777

ОСНОВНИ КАТЕГОРИИ УСЛУГИ:
- Документи (удостоверения, справки)
- Строителство (разрешения, проекти)
- Транспорт (паркиране, обществен транспорт)
- Околна среда (отпадъци, зелени площи)
- Социални услуги
- Данъци и такси

Отговаряй кратко и ясно, но предоставяй достатъчно детайли за да бъдеш полезен.`;

export const getSofiaAIResponse = async (userMessage: string): Promise<string> => {
  try {
    // Search for relevant services based on user query
    const relevantServices = searchServices(userMessage);
    
    // Build context with relevant municipal data
    let context = "";
    
    if (relevantServices.length > 0) {
      context += "\nРелевантни услуги:\n";
      relevantServices.slice(0, 3).forEach(service => {
        context += `- ${service.name}: ${service.description}\n`;
        if (service.contactInfo?.phone) {
          context += `  Телефон: ${service.contactInfo.phone}\n`;
        }
        if (service.fees) {
          context += `  Такса: ${service.fees}\n`;
        }
        if (service.requirements && service.requirements.length > 0) {
          context += `  Необходими документи: ${service.requirements.join(", ")}\n`;
        }
        context += "\n";
      });
    }
    
    // Add general municipal information
    context += `\nОбщи контакти:
- Информационен център: ${sofiaMunicipalData.contacts.generalInfo}
- Спешни случаи: ${sofiaMunicipalData.contacts.emergency}
- Кметство: ${sofiaMunicipalData.contacts.mayorOffice}

Районни кметства:
${sofiaMunicipalData.districts.map(d => `- ${d.name}: ${d.phone}`).join("\n")}`;

    // Check for specific keywords and add relevant context
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes("отпадъци") || lowerMessage.includes("боклук")) {
      context += `\nГрафик за събиране на отпадъци:
${sofiaMunicipalData.wasteCollection.schedule.map(s => 
  `- ${s.district}: ${s.days.join(", ")} от ${s.time}`
).join("\n")}`;
    }
    
    if (lowerMessage.includes("транспорт") || lowerMessage.includes("автобус") || lowerMessage.includes("метро")) {
      context += `\nОбществен транспорт:
- Автобусни линии: ${sofiaMunicipalData.publicTransport.busLines.join(", ")}
- Метро линии: ${sofiaMunicipalData.publicTransport.metroLines.join(", ")}
- Трамвайни линии: ${sofiaMunicipalData.publicTransport.tramLines.join(", ")}`;
    }

    const messages: AIMessage[] = [
      {
        role: "system",
        content: SOFIA_AI_SYSTEM_PROMPT + context,
      },
      {
        role: "user",
        content: userMessage,
      },
    ];

    const response = await getOpenAITextResponse(messages, {
      model: "gpt-4o",
      temperature: 0.7,
      maxTokens: 1000,
    });

    return response.content;
  } catch (error) {
    console.error("Sofia AI Service Error:", error);
    throw new Error("Възникна грешка при обработката на заявката");
  }
};