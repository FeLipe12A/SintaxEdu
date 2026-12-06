import * as SecureStore from 'expo-secure-store';

const CHAVE_TOKEN = 'sintaxedu_token';

export const salvarToken = (token: string) => SecureStore.setItemAsync(CHAVE_TOKEN, token);
export const lerToken = () => SecureStore.getItemAsync(CHAVE_TOKEN);
export const removerToken = () => SecureStore.deleteItemAsync(CHAVE_TOKEN);