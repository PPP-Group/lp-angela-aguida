import { useId, useMemo } from 'react'

import marca from '../assets/marca.svg?raw'
import marcaBranca from '../assets/marca-branca.svg?raw'
import marcaNumero from '../assets/marca-numero.svg?raw'
import marcaNumeroBranca from '../assets/marca-numero-branca.svg?raw'

/* O logotipo aprovado, vindo direto do idv.ai da campanha. Nada aqui é
   redesenhado: são os mesmos vetores, só recortados no fio da caixa.

   Os quatro arquivos trazem ids internos iguais, então cada instância recebe
   um sufixo próprio — dois SVGs na mesma página com o mesmo id fazem o
   segundo herdar o recorte do primeiro. */
const fontes = {
  padrao: marca,
  branca: marcaBranca,
  numero: marcaNumero,
  numeroBranca: marcaNumeroBranca,
}

export function Marca({ variante = 'padrao', altura, className = '', titulo }) {
  const bruto = useId().replace(/[^a-zA-Z0-9]/g, '')

  const svg = useMemo(
    () =>
      fontes[variante]
        .replace(/id="([^"]+)"/g, `id="$1-${bruto}"`)
        .replace(/url\(#([^)]+)\)/g, `url(#$1-${bruto})`),
    [variante, bruto],
  )

  return (
    <span
      className={`marca ${className}`}
      style={altura ? { '--marca-altura': altura } : undefined}
      role="img"
      aria-label={titulo ?? 'Deputada Estadual Angela Águida Portella'}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
