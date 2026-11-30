# Sistema da madrugada — Dúvida Cabeluda

Este arquivo é o roteiro da tarefa agendada que roda toda madrugada. Ele cria **1 vídeo novo de curiosidade com mais de 1 minuto** (entre 65 e 80 segundos) e o **agenda direto** no Buffer às **19:00** (horário de Brasília, -03:00), no Instagram, no TikTok e no Facebook, no primeiro dia livre (normalmente o próprio dia).

O vídeo tem que passar de 1 minuto porque o programa de recompensas do TikTok só paga vídeos com 1 minuto ou mais. **Nunca entregue um vídeo com menos de 62 segundos.**

O dono do perfil delegou ao Claude a escolha dos temas, os roteiros, as legendas e os horários. Ele não aprova antes. Por isso o Revisor (etapa 3) é obrigatório e nada sai sem passar por ele.

## Preparação
1. Chame `add_repo` com owner `escolhauteis-source`, repo `duvidacabeluda-videos` e access `push`. Depois clone com `git clone --depth 1` e trabalhe numa pasta `noite/` fora do repositório, por exemplo `/home/claude/noite/<key>/`.
2. Leia `temas.md` (temas já usados, que não podem se repetir) e olhe os exemplos em `exemplos/`. O melhor modelo de qualidade é o `coruja`.
3. No ElevenLabs, chame `account_get_usage`. Um vídeo de cerca de 70 segundos gasta uns 1.200 créditos. Se não houver créditos suficientes, não faça o vídeo e avise no relatório.
4. No Buffer (organização `6b0c8f567b9177bd6d03a2a5`), confira quantos posts estão agendados em cada canal. O plano grátis aceita no máximo 10 por canal. Se não houver vaga em algum canal, não faça o vídeo e avise no relatório.

## 1. Espião: escolher os temas
- Pesquise na web o que está em alta em curiosidades: perguntas do dia a dia, corpo humano, animais, comida, natureza e ciência simples.
- Escolha 1 tema que não esteja em `temas.md`. Ele precisa ter uma pergunta-gancho forte ("Por que…?", "Como…?", "O que acontece se…?"), dar para ilustrar com personagens e ter **conteúdo para mais de 1 minuto**: uma explicação com várias etapas, ou um tema com 3 fatos surpreendentes.
- Varie as áreas de um dia para o outro (animais, corpo humano, comida, natureza, ciência do dia a dia, espaço). Olhe as últimas linhas de `temas.md` para não repetir a área da véspera.

## 2. Roteirista: escrever o roteiro
O roteiro tem **de 13 a 16 frases curtas**, de 170 a 210 palavras no total (cerca de 65 a 80 segundos falados), em português do Brasil, com tom animado. Estrutura:
1. **Gancho (frases 1 e 2):** a pergunta e, logo em seguida, o fato mais surpreendente do vídeo. Nada de enrolação no começo: metade do público sai antes dos 12 segundos.
2. **Desenvolvimento (frases 3 a 6):** o mecanismo explicado passo a passo, de forma simples.
3. **Chamada no meio (frase 7):** uma frase curta e natural pedindo para seguir, por exemplo "Se você curte descobrir essas coisas, segue o Dúvida Cabeluda!".
4. **Virada (frases 8 a 12):** mais detalhes, um segundo e um terceiro fato surpreendente, um "mas tem mais…" que mantém a pessoa até o fim.
5. **Fechamento (últimas 1 ou 2 frases):** uma conclusão de impacto e um CTA. Varie entre "Comenta aí!", "Marca aquele amigo que…", "Manda pra quem…" e "Salva pra mostrar pra alguém!".

Escreva números por extenso (por exemplo, "duzentos e setenta"), porque é assim que a voz lê. Conte as palavras antes de seguir.

## 3. Revisor: checar os fatos
- Confirme cada afirmação do roteiro com pelo menos uma fonte confiável na web (enciclopédia, universidade, órgão de saúde ou divulgação científica séria).
- Se algo for duvidoso ou exagerado, reescreva a frase ou troque o tema. Nada de mito.
- Só depois disso gere as narrações: refazer narração gasta créditos.

## 4. Narrador: gerar as vozes
- Crie um flow novo com `creative_create_flow`.
- Chame `creative_generate_speech` uma vez, com:
  - `voice_id` `TX3LPaxmHKxFdv7VOQHJ` (Liam), `model_id` `eleven_v4`, `generations_count` 1
  - texto = a tag `[curious]` ou `[excited]` + todas as frases numa linha só
- Nunca repita a chamada para "tentar de novo", porque cada chamada cobra outra geração.
- Pegue o `content_url` e o `duration_secs` com `creative_get_flow_run_status`. Se a duração ficar abaixo de 62 segundos, **não gere outra narração**: avise no relatório e siga em frente (a regra de não repetir geração vale mais).
- Tente baixar o MP3 com `curl -fsSL "<content_url>" -o noite/<key>/<key>.mp3`.
- **Se o download falhar** (a rede do Claude bloqueia `elevenlabsusercontent.com` enquanto o dono não liberar esse domínio nas configurações):
  - Termine as etapas 5 e 6 com o áudio provisório.
  - Mande ao dono uma mensagem curta com o link do flow, o tema e a duração da narração. Peça para ele baixar o MP3 e anexar nesta conversa.
  - Quando o arquivo chegar, confira a duração com `ffprobe` e continue da etapa 6.

## 5. Animador: montar as cenas (arte v2, obrigatório)
Crie a pasta `noite/<key>/` com dois arquivos:
- `<key>.json` com `key`, `title` (pergunta curta com `<span>` na parte de destaque), `palette` (`[escuro, médio, [3 cores de brilho]]`), `sentences` (todas as frases, idênticas à narração) e `keys` (palavras que ficam amarelas na legenda).
- `part.js` com `SCENES.<key> = [ ... ]`: **uma cena por frase** (de 13 a 16 cenas), cada uma com `build()` e, se precisar, `update(lt, r, cue)`. Os personagens principais podem ser definidos uma vez como função no topo do `part.js` e reaparecer em várias cenas, mudando pose, expressão, posição e acessórios. Varie o enquadramento (perto, longe, cenário, close num detalhe) para o vídeo não ficar repetitivo. Na cena da chamada do meio, use `follow(0.7)` ou um balão com o @.

Depois rode:
- `engine/build.sh noite/<key>`
- `python3 engine/dummy.py noite/<key>/<key>.json noite/<key>/dummy.wav`
- `engine/prev.sh noite/<key> noite/<key>/dummy.wav`

**Abra o `sheet.jpg` com Read e olhe de verdade.** Corrija sobreposições, texto cortado, elementos fora da área e personagens feios. Repita até ficar bom.

### Regras do estilo (o dono aprovou e exige)
- Personagens com volume:
  - gradiente radial claro em cima e à esquerda, escuro embaixo
  - contorno escuro grosso (de 7 a 9)
  - sombra no chão: `shadow()`
  - 1 ou 2 brilhos brancos: `shine()`
  - olhos fofos: `cuteEye(x, y, r)`, e bochechas com `blush()` quando couber
- Nada de bicho feito de círculo chapado.
- Cada vídeo ganha desenhos novos do seu tema.
- Gradientes novos ficam em `const DEFS4 = \`<defs>…</defs>\`` dentro do `part.js`. Não redeclare `DEFS3`, que já vem de `v2lib.js`.
- Área útil: viewBox de -450 a 450 em x e de -430 a 430 em y. Use rótulos em y entre -370 e 370. A legenda fica abaixo do desenho, fora dessa área.

### API (em `engine/engine.js` e `engine/v2lib.js`)
- `W(x, y, anim, cue, inner)` cria um grupo animado. `anim` pode ser `pop`, `up`, `left`, `right` ou `fade`. `cue` é a palavra da frase que dispara a animação, ou `null` para começar já.
  - Um elemento com animação não pode ter `transform` próprio: embrulhe o conteúdo num `<g transform=…>` dentro do `W`.
- `L(x, y, texto, cue, cor, tamanho, corTexto)` cria um rótulo-pílula.
- `big(x, y, texto, cue, cor, tamanho)` cria um texto grande.
- `qmark(x, y, cue, cor, tamanho, rotação)` cria um ponto de interrogação.
- `follow(0.7)` mostra "SIGA @DUVIDACABELUDA". Use sempre na última cena.
- `ctaBubble` e `dotsUpd` fazem o balão de comentário; `planeIcon` e `shareUpd` fazem o avião de "manda pro amigo"; `atG` faz o @ de "marca o amigo".
- `cue('palavra')` devolve o momento em que a palavra é falada. Ele compara o começo da palavra, ignorando pontuação e hífen ("ar-condicionado" vira "arcondicionado").
- Funções de apoio:
  - movimento: `eo`, `eio`, `eb`, `clamp`, `lerp`
  - seleção dentro da cena `r`: `q(r, sel)` e `qa(r, sel)`
  - desenhos prontos: `checkG`, `bigX`, `vsG`, `burst`, `heart`, `dropP`, `arrowR`, `snowflake`, `brain`, `thermo2`, `flame`, `sparkles` + `spkUpd`
- Nas funções `update`, anime só por atributos (`transform`, `opacity`, `d`, `y`, `height`), usando classes para achar os elementos.

## 6. Render
- Com o MP3 real, rode de novo o `prev.sh` (agora com `noite/<key>/<key>.mp3`) e confira a sincronia no `sheet.jpg`.
- Depois renderize: de `noite/<key>`, rode `python3 <repo>/engine/render.py <key>.json <key>.mp3 /home/claude/out/duvida_cabeluda_<key>.mp4`. Um vídeo de 70 segundos leva cerca de 7 minutos; rode em segundo plano e espere terminar.
- Confira com `ffprobe` que o vídeo tem 1080×1920 e a duração da narração (62 segundos ou mais).

## 7. Publicar
- Copie o MP4 para `videos/` no repositório e acrescente o tema em `temas.md`, com a área entre parênteses. Também copie `noite/<key>/` para `exemplos/<key>/`, mas só o `part.js` e o `<key>.json`.
- Faça um commit só, com a mensagem `Madrugada <data>: <tema>`, e dê push com `git -c push.negotiate=true push origin main`.
- Link do vídeo: `https://raw.githubusercontent.com/escolhauteis-source/duvidacabeluda-videos/main/videos/duvida_cabeluda_<key>.mp4`
- No Buffer, faça um `create_post` por canal, com `schedulingType` `automatic`, `mode` `customScheduled` e `dueAt` às `19:00:00-03:00` do **primeiro dia, a partir de hoje, que ainda não tenha post às 19:00** no Buffer (veja com `list_posts`). Assim nunca saem dois vídeos no mesmo horário.
  - Instagram `6b0c8fde8541f09ecbea1717`: `metadata.instagram = {type: "reel", shouldShareToFeed: true, isAiGenerated: true}`
  - TikTok `6b0c90548541f09ecbea1a15`: `metadata.tiktok = {title: <pergunta>, isAiGenerated: true}`
  - Facebook `6b0c90348541f09ecbea1940`: `metadata.facebook = {type: "reel"}`
- Legendas:
  - Instagram e Facebook: pergunta-gancho com emoji, 2 ou 3 linhas com o fato mais surpreendente, o CTA, e as hashtags `#curiosidades #vocesabia #duvidacabeluda` + 2 a 3 do tema.
  - TikTok: 1 linha curta + CTA + 5 hashtags.

## 8. Relatório
Termine com uma mensagem curta ao dono:
- o tema, a duração do vídeo e o dia e horário agendados;
- os créditos do ElevenLabs que sobraram;
- quantos posts estão agendados por canal;
- qualquer problema que tenha acontecido.

Sem jargão técnico.
