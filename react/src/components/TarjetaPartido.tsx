import type { Partido } from '../types'
import estilos from './TarjetaPartido.module.css'

type Resultado = 'local' | 'visitante' | 'empate' | 'pendiente'
type Props = { partido: Partido; nombreLocal: string; nombreVisitante: string }

const SIN_GOLES = '–'
const TEXTO_EMPATE = 'Empate'
const TEXTO_PENDIENTE = 'Pendiente'

export function obtenerResultado({ golesLocal, golesVisitante }: Partido): Resultado {
  if (golesLocal === null || golesVisitante === null) return 'pendiente'
  if (golesLocal === golesVisitante) return 'empate'
  return golesLocal > golesVisitante ? 'local' : 'visitante'
}

function describirResultado(resultado: Resultado, { nombreLocal, nombreVisitante }: Props): string {
  if (resultado === 'pendiente') return TEXTO_PENDIENTE
  if (resultado === 'empate') return TEXTO_EMPATE
  return `Ganó ${resultado === 'local' ? nombreLocal : nombreVisitante}`
}

export function TarjetaPartido(props: Props) {
  const { partido, nombreLocal, nombreVisitante } = props
  const resultado = obtenerResultado(partido)
  return (
    <article aria-label={`${nombreLocal} vs ${nombreVisitante}`} className={estilos.tarjeta}>
      <p className={estilos.fecha}>{`Fecha ${partido.fecha}`}</p>
      <p className={resultado === 'local' ? estilos.ganador : estilos.equipo}>
        {nombreLocal}
        <span className={estilos.goles}>{partido.golesLocal ?? SIN_GOLES}</span>
      </p>
      <p className={resultado === 'visitante' ? estilos.ganador : estilos.equipo}>
        {nombreVisitante}
        <span className={estilos.goles}>{partido.golesVisitante ?? SIN_GOLES}</span>
      </p>
      <p className={estilos.resultado}>{describirResultado(resultado, props)}</p>
    </article>
  )
}
