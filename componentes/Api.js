import { Alert } from "react-native";

const API_BASE_URL = "https://apifarmacia.webapptech.site/api";

// --- Função para LISTAR ---
export const fetchEstoque = async (setRegistros ) => {
    try {
        const response = await fetch(`${API_BASE_URL}/medicamentos`);
        const responseText = await response.text();

        if (!response.ok) {
            let errorData;
            try { errorData = JSON.parse(responseText); } catch (e) {
                console.error("A resposta da API (fetch) não é um JSON válido:", responseText);
                throw new Error(`Erro de comunicação. Status: ${response.status}`);
            }
            if (errorData.message === "Nenhum medicamento encontrado.") {
                setRegistros([]);
                return;
            } else {
                throw new Error(errorData.message || 'Erro desconhecido');
            }
        }
        const data = JSON.parse(responseText);
        setRegistros(data.data || data);
    } catch (error) {
        console.error("Erro final em fetchEstoque:", error.message);
        Alert.alert("Erro de Conexão", "Não foi possível buscar os dados do servidor.");
    }
};

// --- Função para CRIAR ---
export const createProduct = async (productData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/remedio`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(productData),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Resposta de erro da API (create):", errorText);
            throw new Error(`Erro ao cadastrar. Status: ${response.status}`);
        }
        
        Alert.alert("Sucesso!", "Cadastro realizado com sucesso!");
        return await response.json();
    } catch (error) {
        console.error("Erro em createProduct:", error.message);
        Alert.alert("Erro ao Cadastrar", "Ocorreu uma falha ao tentar cadastrar o produto.");
        throw error;
    }
};

// Adicione aqui as outras funções (delete, update) se precisar
