    function aplicarTaxaPercentual(valor, taxaPercentual) {
        return valor - (valor * (taxaPercentual / 100));
    }

    function aplicarTaxaFixa(valor, taxa) {
        return valor - taxa;

    }

    module.exports = {
        aplicarTaxaPercentual,
        aplicarTaxaFixa
    };