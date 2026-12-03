import { Route } from 'react-router-dom'
import { EmDesenvolvimento } from '@/pages/EmDesenvolvimento'
import { PainelIndicadores } from '@/pages/indicadores/PainelIndicadores'
import { MeusPrompts, PromptsTjma } from '@/pages/prompts'
import { AssistenteTopo } from './Assistente'
import { HomeTopo } from './Home'
import { ShellTopo } from './Shell'

/** Versão A — navegação no topo. */
export const routesV1 = (
  <Route element={<ShellTopo />}>
    <Route path="inicio" element={<HomeTopo />} />
    <Route path="assistente" element={<AssistenteTopo />} />
    <Route path="indicadores" element={<PainelIndicadores />} />
    <Route path="meus-prompts" element={<MeusPrompts />} />
    <Route path="prompts-tjma" element={<PromptsTjma />} />
    <Route path="*" element={<EmDesenvolvimento />} />
  </Route>
)
