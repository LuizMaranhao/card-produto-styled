import { useState } from 'react';
import styled from 'styled-components';

// Card com efeito de elevação e brilho
const Card = styled.div`
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 20px;
  padding: 15px;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-10px);
    border-color: #38bdf8;
    box-shadow: 0 10px 30px rgba(56, 189, 248, 0.2);
  }
`;

const Foto = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 15px;
`;

const Info = styled.div`
  padding: 10px;
  
  h2 {
    font-size: 1.1rem;
    margin-bottom: 8px;
    color: #f1f5f9;
  }

  span {
    display: block;
    font-size: 1.4rem;
    font-weight: bold;
    color: #38bdf8;
    margin-bottom: 15px;
  }
`;

const Botao = styled.button`
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  text-transform: uppercase;
  color: #fff;
  
  /* Lógica dinâmica via Props */
  background: ${props => props.adicionado ? '#10b981' : '#38bdf8'};

  &:hover {
    filter: brightness(1.2);
  }
`;

const CardProduto = ({ nome, preco, imagem }) => {
  const [adicionado, setAdicionado] = useState(false);

  return (
    <Card>
      <Foto src={imagem} alt={nome} />
      <Info>
        <h2>{nome}</h2>
        <span>R$ {preco}</span>
        <Botao 
          adicionado={adicionado} 
          onClick={() => setAdicionado(!adicionado)}
        >
          {adicionado ? '✔️ No Carrinho' : '🛒 Comprar'}
        </Botao>
      </Info>
    </Card>
  );
};

export default CardProduto;
