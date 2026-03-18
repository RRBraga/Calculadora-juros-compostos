import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

const App = () => {
    const [initialAmount, setInitialAmount] = useState('');
    const [contribution, setContribution] = useState('');
    const [term, setTerm] = useState('');
    const [interestRate, setInterestRate] = useState('');

    const [termUnit, setTermUnit] = useState('months'); // months | years
    const [contributionFrequency, setContributionFrequency] = useState('monthly'); // monthly | quarterly | semi-annually | annually
    const [interestRatePeriod, setInterestRatePeriod] = useState('monthly'); // monthly | annually

    const [results, setResults] = useState(null);
    const [error, setError] = useState('');

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    };

    const handleCalculate = (e) => {
        e.preventDefault();
        setError('');
        
        const termNum = parseFloat(term);
        const rateNum = parseFloat(interestRate);
        const contributionNum = parseFloat(contribution) || 0;

        if (isNaN(termNum) || termNum <= 0) {
            setError('O prazo deve ser um número positivo.');
            setResults(null);
            return;
        }
        if (isNaN(rateNum) || rateNum <= 0) {
            setError('A taxa de juros deve ser um número positivo.');
            setResults(null);
            return;
        }
        if (contributionNum < 0) {
            setError('O valor do aporte não pode ser negativo.');
            setResults(null);
            return;
        }

        const p = parseFloat(initialAmount) || 0;
        const c = contributionNum;

        const totalMonths = termUnit === 'years' ? termNum * 12 : termNum;
        const monthlyRate = interestRatePeriod === 'annually' ? (rateNum / 100) / 12 : rateNum / 100;
        
        const contributionMonths = {
            'monthly': 1,
            'quarterly': 3,
            'semi-annually': 6,
            'annually': 12
        }[contributionFrequency];

        let balance = p;
        let totalInvested = p;

        for (let month = 1; month <= totalMonths; month++) {
            balance *= (1 + monthlyRate);
            if (c > 0 && (month % contributionMonths === 0)) {
                balance += c;
                totalInvested += c;
            }
        }

        const totalInterest = balance - totalInvested;

        setResults({
            totalInvested,
            totalInterest,
            finalBalance: balance,
        });
    };
    
    const handleClear = () => {
        setInitialAmount('');
        setContribution('');
        setTerm('');
        setInterestRate('');
        setTermUnit('months');
        setContributionFrequency('monthly');
        setInterestRatePeriod('monthly');
        setResults(null);
        setError('');
    };

    return (
        <>
            <header className="bg-primary text-white text-center py-3 shadow-sm sticky-top">
                 <h1 className="h3 mb-0 fw-bold">Juros Compostos</h1>
            </header>
            <main className="py-4 py-md-5">
                <div className="container-fluid" style={{ maxWidth: '800px' }}>
                    <div className="card shadow-lg border-0 rounded-4">
                        <div className="card-body p-4 p-sm-5">
                            <form onSubmit={handleCalculate} noValidate>
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <label htmlFor="term" className="form-label fw-medium">Prazo *</label>
                                        <div className="input-group">
                                            <input id="term" type="number" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Ex: 10" required className="form-control" aria-label="Prazo" />
                                            <select value={termUnit} onChange={(e) => setTermUnit(e.target.value)} className="form-select" style={{flex: '0 0 85px'}} aria-label="Unidade de prazo">
                                                <option value="months">Meses</option>
                                                <option value="years">Anos</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="interestRate" className="form-label fw-medium">Taxa de Juros *</label>
                                        <div className="input-group">
                                            <input id="interestRate" type="number" step="0.01" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} placeholder="Ex: 10" required className="form-control" aria-label="Taxa de Juros" />
                                            <span className="input-group-text">%</span>
                                            <select value={interestRatePeriod} onChange={(e) => setInterestRatePeriod(e.target.value)} className="form-select" style={{flex: '0 0 95px'}} aria-label="Período da taxa de juros">
                                                <option value="monthly">Mensal</option>
                                                <option value="annually">Anual</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="initialAmount" className="form-label fw-medium">Valor Inicial (Opcional)</label>
                                        <div className="input-group">
                                            <span className="input-group-text">R$</span>
                                            <input id="initialAmount" type="number" step="0.01" value={initialAmount} onChange={(e) => setInitialAmount(e.target.value)} placeholder="0,00" className="form-control" aria-label="Valor Inicial" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="contribution" className="form-label fw-medium">Aporte (Opcional)</label>
                                        <div className="input-group">
                                            <span className="input-group-text">R$</span>
                                            <input id="contribution" type="number" step="0.01" value={contribution} onChange={(e) => setContribution(e.target.value)} placeholder="0,00" className="form-control" aria-label="Valor do Aporte" />
                                            <select value={contributionFrequency} onChange={(e) => setContributionFrequency(e.target.value)} className="form-select" style={{flex: '0 0 120px'}} aria-label="Frequência do aporte">
                                                <option value="monthly">Mensal</option>
                                                <option value="quarterly">Trimestral</option>
                                                <option value="semi-annually">Semestral</option>
                                                <option value="annually">Anual</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-grid gap-3 d-sm-flex justify-content-center mt-5">
                                    <button type="submit" className="btn btn-primary btn-lg px-5">
                                        Calcular
                                    </button>
                                    <button type="button" onClick={handleClear} className="btn btn-outline-secondary btn-lg px-5">
                                        Limpar
                                    </button>
                                </div>
                            </form>

                            {error && <div className="alert alert-danger text-center mt-4" role="alert">{error}</div>}

                            {results && (
                                <div className="mt-5 border-top pt-4" aria-live="polite">
                                    <h2 className="text-center fw-bold h3 mb-4">
                                        Resultado da Simulação
                                    </h2>
                                    <div className="row g-3 text-center">
                                        <div className="col-sm">
                                            <div className="p-3 bg-light rounded-3 h-100">
                                                <p className="text-muted mb-1">Valor Investido</p>
                                                <p className="h4 fw-semibold text-dark mb-0">{formatCurrency(results.totalInvested)}</p>
                                            </div>
                                        </div>
                                        <div className="col-sm">
                                            <div className="p-3 bg-success-subtle text-success-emphasis rounded-3 h-100">
                                                <p className="mb-1">Total em Juros</p>
                                                <p className="h4 fw-semibold mb-0">{formatCurrency(results.totalInterest)}</p>
                                            </div>
                                        </div>
                                        <div className="col-sm">
                                            <div className="p-3 bg-primary-subtle text-primary-emphasis rounded-3 h-100 border border-primary-subtle">
                                                <p className="mb-1">Montante Final</p>
                                                <p className="h3 fw-bold mb-0">{formatCurrency(results.finalBalance)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="container-fluid mt-4" style={{ maxWidth: '800px' }}>
                    <div className="card shadow-sm border-0 rounded-4">
                        <div className="card-body p-4 p-sm-5">
                            <h2 className="card-title h4 fw-bold mb-3">O que são Juros Compostos?</h2>
                            <p className="card-text">
                                Juros compostos são conhecidos como "juros sobre juros". Eles representam a mágica do crescimento exponencial dos seus investimentos ao longo do tempo.
                            </p>
                            <p className="card-text">
                                Diferente dos juros simples, que rendem apenas sobre o valor inicial, os juros compostos são calculados sobre o valor inicial somado aos juros já acumulados.
                            </p>
                            <h5 className="h6 fw-semibold mt-4">Como funciona?</h5>
                            <p className="card-text">
                                A cada período, os juros ganhos são reinvestidos, gerando ainda mais juros no período seguinte. Esse ciclo cria um efeito "bola de neve", acelerando significativamente o crescimento do seu patrimônio. Quanto maior o prazo e os aportes, mais poderoso se torna esse efeito.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);