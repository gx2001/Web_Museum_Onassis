// @ts-ignore
import React from 'react';
import ChatBot from "react-chatbotify";
import LlmConnector, {LlmConnectorBlock, OllamaProvider} from "@rcb-plugins/llm-connector";
// @ts-ignore
import logo from '../../assets/assets/images/logo.png'

function OnasisChatbot() {
    const settings = {
        general: {},
        voice: {
            disabled: true,
        },
        notification: {
            disabled: true,
        },
        chatButton: {
            icon: logo,
        },
        tooltip: {
            text: "Hi visitor!",
        },
        header: {
            title: 'OnassisBot',
            showAvatar: true,
            avatar: logo,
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
                    model: 'gemma3',
                }),
            },
        } as LlmConnectorBlock
    }

    return (
        <ChatBot flow={flow} plugins={[LlmConnector()]} themes={theme} settings={settings}/>
    );
}

export default OnasisChatbot;