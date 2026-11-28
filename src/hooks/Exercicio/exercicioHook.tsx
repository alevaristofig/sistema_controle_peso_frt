const useExercicio = () => {

    /**
     * Máscara de tempo: dígitos da direita para a esquerda com 2 casas decimais.
     * Ex.: 1 → 0.01 | 3050 → 30.50
     */
    const formatarTempoInput = (tempo: string): string => {
        let digitos = tempo.replace(/\D/g, '');

        if (!digitos) {
            return '';
        }

        // Evita valores absurdos (até 9999.99 minutos)
        digitos = digitos.slice(0, 6);

        return (parseInt(digitos, 10) / 100).toFixed(2);
    };

    /**
     * Converte o tempo mascarado para inteiro compatível com java.lang.Long.
     * Ex.: "30.50" → 31 | "30.00" → 30
     */
    const formatarTempoParaLong = (tempo: string): number => {
        if (!tempo) {
            return 0;
        }

        const num = parseFloat(tempo.replace(',', '.'));
        return Number.isNaN(num) ? 0 : Math.round(num);
    };

    return { formatarTempoInput, formatarTempoParaLong };
};

export default useExercicio;
