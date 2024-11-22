import React, { useEffect, useState } from 'react';
import { getEmpresas, getCotacoesComLimite, getNomeEmpresaPorTicker } from '../services/polygon';

const Acoes = () => {
    const [acoes, setAcoes] = useState([]);
    const [nomesEmpresas, setNomesEmpresas] = useState({});

    useEffect(() => {
        const fetchAcoes = async () => {
            try {
                // Obtém os tickers das empresas
                const empresas = await getEmpresas();
                const tickers = empresas.map((empresa) => empresa.ticker);

                // Obtém as cotações com limite de 5 tickers
                const cotacoes = await getCotacoesComLimite(tickers);
                setAcoes(cotacoes);

                // Busca os nomes das empresas para os tickers obtidos
                const nomes = {};
                for (const acao of cotacoes) {
                    const nome = await getNomeEmpresaPorTicker(acao.T);
                    nomes[acao.T] = nome;
                }
                setNomesEmpresas(nomes);
            } catch (error) {
                console.error('Erro ao buscar dados das ações:', error);
            }
        };

        fetchAcoes();
    }, []);

    return (
        <div>
            <h1>Lista de Ações</h1>
            <ul>
                {acoes.map((acao, index) => (
                    <li key={index}>
                        {nomesEmpresas[acao.T] || acao.T} - Última cotação: {acao.c ? `$${acao.c.toFixed(2)}` : 'N/A'}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Acoes;
