import CardProduto from './components/CardProduto';
import GlobalStyle from './styles/GlobalStyle';
import styled from 'styled-components';

// Wrapper principal que centraliza todo o conteúdo [cite: 2026-01-13]
const MainWrapper = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center; 
  padding: 60px 20px;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 50px;

  h1 {
    font-size: 3rem;
    background: linear-gradient(90deg, #38bdf8, #818cf8);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 10px;
  }

  p {
    color: #94a3b8;
    font-size: 1.1rem;
    text-transform: uppercase;
    letter-spacing: 2px;
  }
`;

const VitrineGrid = styled.div`
  display: grid;
  /* Define colunas fixas para garantir que os cards não fiquem esticados */
  grid-template-columns: repeat(auto-fit, 300px); 
  gap: 30px;
  width: 100%;
  max-width: 1300px; 
  justify-content: center; /* Centraliza a grade na tela */
`;

function App() {
  const produtos = [
    { id: 1, nome: "Cadeira Gamer Elite", preco: "1.299,00", img: "https://images.unsplash.com/photo-1616627561839-07437f84997a?w=500" },
    { id: 2, nome: "Mouse Wireless Pro", preco: "250,00", img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500" },
    { id: 3, nome: "Teclado Mecânico RGB", preco: "480,00", img: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500" },
    { id: 4, nome: "Monitor Ultrawide 34\"", preco: "2.150,00", img: "https://images.unsplash.com/photo-1547115941-95454069c999?w=500" },
  ];

  return (
    <>
      <GlobalStyle />
      <MainWrapper>
        <Header>
          <h1>✨ Nossa Loja Tech ✨</h1>
          <p>Hardware de alto desempenho</p>
        </Header>
        <VitrineGrid>
          {produtos.map(p => (
            <CardProduto 
              key={p.id} 
              nome={p.nome} 
              preco={p.preco} 
              imagem={p.img} 
            />
          ))}
        </VitrineGrid>
      </MainWrapper>
    </>
  );
}

export default App;
