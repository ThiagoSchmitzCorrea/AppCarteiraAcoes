import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getEmpresas, getCotacoesComLimite, getNomeEmpresaPorTicker } from '../../services/polygon';

const API_URL = 'http://192.168.0.178:1234';

const Acoes = () => {
    const [acoes, setAcoes] = useState([]);
    const [nomesEmpresas, setNomesEmpresas] = useState({});

    useEffect(() => {
        const fetchAcoes = async () => {
            try {
                const empresas = await getEmpresas();
                const tickers = empresas.map((empresa) => empresa.ticker);

                const cotacoes = await getCotacoesComLimite(tickers);
                setAcoes(cotacoes);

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

    const comprarAcao = async (userId, ticker, price, quantidade) => {
        if (quantidade <= 0) {
            alert('Quantidade inválida para compra.');
            return;
        }

        try {
            const response = await axios.post(`${API_URL}/comprar`, {
                userId,
                ticker,
                price,
                quantidade,
            });
            alert(response.data.message);
        } catch (error) {
            console.error('Erro ao comprar ação:', error);
            alert('Erro ao realizar compra.');
        }
    };

    return { acoes, nomesEmpresas, comprarAcao };
};

export default Acoes;
