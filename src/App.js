import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [logado, setLogado] = useState(false);
  const [usuario, setUsuario] = useState('');
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [economia, setEconomia] = useState(0);
  const [metaTotal] = useState(200000);
  const [novoValor, setNovoValor] = useState('');
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = () => {
    if (nomeUsuario.trim()) {
      setUsuario(nomeUsuario);
      setLogado(true);
    }
  };

  const adicionarEconomia = () => {
    if (novoValor === '' || parseFloat(novoValor) <= 0) {
      alert('Por favor, digite um valor válido.');
      return;
    }

    const valor = parseFloat(novoValor);
    const novaEconomia = economia + valor;
    
    setEconomia(novaEconomia);
    setHistorico([
      { 
        id: Date.now(),
        data: new Date().toLocaleDateString('pt-BR'), 
        quem: usuario || 'Você', 
        valor: valor 
      },
      ...historico
    ]);
    setNovoValor('');
  };

  const deletarItem = (id) => {
    const itemDeletado = historico.find(item => item.id === id);
    if (itemDeletado) {
      setEconomia(economia - itemDeletado.valor);
      setHistorico(historico.filter(item => item.id !== id));
    }
  };

  const faltaPoupar = metaTotal - economia;
  const percentualProgresso = (economia / metaTotal) * 100;
  const mesesRestantes = faltaPoupar / 1500;

  if (showSplash) {
    return (
      <div className="splash-screen">
        <div className="splash-logo">IG</div>
      </div>
    );
  }

  if (!logado) {
    return (
      <div className="login-container">
        <div className="login-card">
          <div className="logo-ig-premium">IG</div>
          <p className="login-descricao">Planeje seu futuro.</p>
          
          <input
            type="text"
            placeholder="Seu nome"
            value={nomeUsuario}
            onChange={(e) => setNomeUsuario(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            className="login-input"
          />
          
          <button onClick={handleLogin} className="login-botao">
            Acessar →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <div className="header-top">
          <span className="logo-pequeno-premium">IG</span>
        </div>
        <p className="usuario-nome">Olá, {usuario} 👋</p>
        <p className="data-meta">Dashboard</p>
      </div>

      <div className="card-principal">
        <p className="label">🏠 Apartamento</p>
        
        <div className="progress-circle-container">
          <div 
            className="progress-circle"
            style={{'--progress-angle': `${percentualProgresso * 3.6}deg`}}
          >
            <div className="progress-content">
              <div className="progress-percentage">{percentualProgresso.toFixed(0)}%</div>
              <div className="progress-label">Progresso</div>
            </div>
          </div>
        </div>

        <div className="barra-container">
          <div className="barra-progresso">
            <div 
              className="barra-preenchida" 
              style={{width: `${Math.min(percentualProgresso, 100)}%`}}
            />
          </div>
        </div>

        <p className="label">R$ {economia.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
        <p className="label" style={{color: '#666'}}>de R$ {metaTotal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
      </div>

      <div className="info-cards">
        <div className="info-card">
          <div className="info-card-icon">💰</div>
          <div className="info-card-label">Economizado</div>
          <div className="info-card-valor">R$ {economia.toLocaleString('pt-BR')}</div>
        </div>

        <div className="info-card">
          <div className="info-card-icon">📍</div>
          <div className="info-card-label">Faltam</div>
          <div className="info-card-valor">R$ {faltaPoupar.toLocaleString('pt-BR')}</div>
        </div>

        <div className="info-card">
          <div className="info-card-icon">⏱️</div>
          <div className="info-card-label">Em meses</div>
          <div className="info-card-valor">{mesesRestantes > 0 ? mesesRestantes.toFixed(0) : '0'}</div>
        </div>

        <div className="info-card">
          <div className="info-card-icon">🏆</div>
          <div className="info-card-label">Meta</div>
          <div className="info-card-valor">{percentualProgresso.toFixed(0)}%</div>
        </div>
      </div>

      <div className="insight-card">
        {mesesRestantes > 0 ? (
          <p>
            Com aportes de <strong>R$ 1.500/mês</strong>, você conquistará a meta em aproximadamente <strong>{mesesRestantes.toFixed(0)} meses</strong>.
          </p>
        ) : (
          <p>
            <strong>Parabéns!</strong> Você conquistou sua meta de patrimônio.
          </p>
        )}
      </div>

      <input
        type="number"
        placeholder="Quanto você economizou?"
        value={novoValor}
        onChange={(e) => setNovoValor(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && adicionarEconomia()}
        className="input-valor"
      />

      <button onClick={adicionarEconomia} className="botao-principal">
        Registrar aporte
      </button>

      <div className="historico-section">
        <h3>📊 Histórico</h3>
        {historico.length === 0 ? (
          <div className="empty-state">
            Nenhum aporte registrado.
          </div>
        ) : (
          <div className="historico-lista">
            {historico.map((item) => (
              <div key={item.id} className="item-historico">
                <div className="historico-header">
                  <strong>{item.data}</strong>
                  <span className="quem">• {item.quem}</span>
                  <button 
                    onClick={() => deletarItem(item.id)}
                    className="botao-deletar"
                    title="Remover"
                  >
                    ✕
                  </button>
                </div>
                <div className="historico-valor">
                  R$ <span className="valor-positivo">{item.valor.toLocaleString('pt-BR')}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <button onClick={() => setLogado(false)} className="botao-logout">
        Sair
      </button>
    </div>
  );
}

export default App;