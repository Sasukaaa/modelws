async function tempoCriacao() {
    const url = 'https://raw.githubusercontent.com/guilhermeonrails/api/main/numero-usuarios.json'
    const res = await fetch(url)
    const dados = await res.json()
    const nomeDasRedes = Object.keys(dados)
    const quantidadeUsuarios = Object.values(dados)
    
    console.log(dados)
    }
    
   tempoCriacao()
    const data = [
        {
        x: modelos,
        y: tempoGasto,
        type: 'bar',
        marker: {
            color: getCSS('--primary-color')
          }
        }
        ]
        criarGrafico(data, layout)
        const layout = {
            plot_bgcolor: getCSS('--bg-color'),
            paper_bgcolor: getCSS('--bg-color'),
            title: {
                text: 'modelo com maior tempo perdido',
                x: 0,
                font: {
                    color: getCSS('--primary-color'),
                    family: getCSS('--font'),
                    size: 30
                }
        },
        xaxis: {
            tickfont: tickConfig,
                color: getCSS('--primary-color'),
                size: 16,
                family: getCSS('--font'),
                title: {
                text: 'nome das redes sociais',
                font: {
                color: getCSS('--secundary-color')
               }
             }
        },
        yaxis: {
            tickfont: tickConfig,
            title: {
            text: 'tempo base',
            font: {
            color: getCSS('--secundary-color')
               }
             }
          },
        }
       import { getCSS, tickConfig } from "./common.js"