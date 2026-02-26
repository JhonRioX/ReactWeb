import '../components/home.css'

function Home() {

    const noticias = [
        {
          id: 1,
          imagem: "https://scansource.com.br/wp-content/uploads/2024/02/Imagem-Principal.jpg",
          titulo: "Nova IA revoluciona o mercado",
          descricao: "Uma nova tecnologia promete mudar a forma como usamos inteligência artificial."
        },
        {
          id: 2,
          imagem: "https://www.mbloging.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fyynr1uml%2Fproduction%2Fd3f0ff2ab5398aaffb00fa0b3afcb238772f42e7-1024x576.jpg%3Fw%3D1024%26auto%3Dformat&w=3840&q=75",
          titulo: "React domina o mercado",
          descricao: "React continua sendo uma das bibliotecas mais usadas do mundo."
        },
        {
          id: 3,
          imagem: "https://blog.eseg.edu.br/wp-content/uploads/2023/07/Blogpost-Seguranca-Digital.png",
          titulo: "Segurança digital em alta",
          descricao: "Ataques cibernéticos aumentam e exigem mais proteção."
        }
    ];

    return (
        <>

        <div className='container'>
            <div className='cards'>
                {noticias.map((noticia) => (
                    <div className='card'>
                        <h1>{noticia.id}</h1>
                        <img src={noticia.imagem}/>
                        <h2>{noticia.titulo}</h2>
                        <h4>{noticia.descricao}</h4>
                    </div>
                ))}
            </div>
        </div>
        
        </>
    )
    
}

export default Home