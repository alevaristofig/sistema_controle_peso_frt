const usePeso = () => {

    /**
     * Máscara de peso: dígitos da direita para a esquerda com 2 casas decimais.
     * Ex.: 1 → 0.01 | 109 → 1.09 | 10900 → 109.00
     */
    const formatarPesoInput = (peso: string): string => {
        let digitos = peso.replace(/\D/g, '');

        if (!digitos) {
            return '';
        }

        // Evita pesos absurdos (até 9999.99)
        digitos = digitos.slice(0, 6);

        const valor = (parseInt(digitos, 10) / 100).toFixed(2);

        return valor;
    };

    const formatarPeso = (peso: string): number => {
        if (!peso) {
            return 0;
        }

        const num = parseFloat(peso.replace(',', '.'));
        return Number.isNaN(num) ? 0 : num;
    };

    return { formatarPeso, formatarPesoInput };
};

export default usePeso;
