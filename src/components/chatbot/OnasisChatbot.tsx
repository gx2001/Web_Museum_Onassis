// @ts-ignore
import React from 'react';
import ChatBot from "react-chatbotify";
import LlmConnector, {LlmConnectorBlock, OllamaProvider} from "@rcb-plugins/llm-connector";
// @ts-ignore
// import robotAvatar from "../../../public/robot.svg"

function OnasisChatbot() {
    const settings = {
        general: {},
        voice: {
            disabled: true,
        },
        notification: {
            disabled: true,
        },
        // chatButton: {
        //     icon: robotAvatar,
        // },
        tooltip: {
            text: "Hi traveller!"
        },
        header: {
            title: 'Antikytherus',
            showAvatar: true,
            // avatar: robotAvatar,
        }

    }
    const theme = {id: "minimal_midnight"}
    const flow = {
        start: {
            message: "Hello, Im the Anitkytherus, your Greek tour guide. Ask me anything!",
            transition: 0,
            path: 'llm',
        },
        llm: {
            llmConnector: {
                provider: new OllamaProvider({
                    baseUrl: 'http://localhost:11434/api/chat',
                    mode: 'proxy',
                    model: 'robot',
                }),
            },
        } as LlmConnectorBlock
    }

    return (
        <ChatBot flow={flow} plugins={[LlmConnector()]} themes={theme} settings={settings}>

        </ChatBot>
    );
}

export default OnasisChatbot;