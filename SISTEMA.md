# Sistema da madrugada — Dúvida Cabeluda

Este arquivo é o roteiro da tarefa agendada que roda toda madrugada. Ele cria **3 vídeos novos** de curiosidade e os **agenda direto** no Buffer às **11:30, 17:00 e 19:00** (no primeiro dia livre, normalmente o próprio dia) (horário de Brasília, -03:00), no Instagram, no TikTok e no Facebook.

O dono do perfil delegou ao Claude a escolha dos temas, os roteiros, as legendas e os horários. Ele não aprova antes. Por isso o Revisor (etapa 3) é obrigatório e nada sai sem passar por ele.

## Preparação
1. Chame `add_repo` com owner `escolhauteis-source`, repo `duvidacabeluda-videos` e access `push`. Depois clone com `git clone --depth 1` e trabalhe numa pasta `noite/` fora do repositório, por exemplo `/home/claude/noite/<key>/`.
2. Leia `temas.md` (temas já usados, que não podem se repetir) e olhe os exemplos em `exemplos/`. O melhor modelo de qualidade é o `coruja`.
3. No ElevenLabs, chame `account_get_usage`. Cada vídeo gasta cerca de 400 créditos. Se não houver créditos para os 3, faça só quantos couberem e avise no relatório.
4. No Buffer (organização `6b0c8f567b9177bd6d03a2a5`), confira quantos posts estão agendados em cada canal. O plano grátis aceita no máximo 10 por canal. Se não houver 3 vagas livres em cada canal, faça só quantos couberem.

## 1. Espião: escolher os temas
- Pesquise na web o que está em alta em curiosidades: perguntas do dia a dia, corpo humano, animais, comida, natureza e ciência simples.
- Escolha 3 temas que não estejam em `temas.md`, que tenham uma pergunta-gancho forte ("Por que…?", "Como…?") e que dê para ilustrar com personagens.
- Varie as áreas: por exemplo, 1 de animal, 1 de corpo humano e 1 de comida ou natureza.

## 2. Roteirista: escrever os roteiros
Cada roteiro tem **6 frases curtas**, cerca de 20 a 25 segundos falados, em português do Brasil, com tom animado:
1. A pergunta-gancho.
2. A resposta direta, de impacto.
3. e 4. O mecanismo, explicado de forma simples.
5. Um detalhe surpreendente ou um "mas relaxa…".
6. Um CTA. Varie entre "Comenta aí!", "Marca aquele amigo que…", "Manda pra quem…" e "Salva pra mostrar pra alguém!".

Escreva números por extenso (por exemplo, "duzentos e setenta"), porque é assim que a voz lê.

## 3. Revisor: checar os fatos
- Confirme cada afirmação dos roteiros com pelo menos uma fonte confiável na web (enciclopédia, universidade, órgão de saúde ou divulgação científica séria).
- Se algo for duvidoso ou exagerado, reescreva a frase ou troque o tema. Nada de mito.
- Só depois disso gere as narrações: refazer narração gasta créditos.

## 4. Narrador: gerar as vozes
- Crie um flow novo com `creative_create_flow` e use-o para os 3 vídeos.
- Para cada vídeo, chame `creative_generate_speech` com:
  - `voice_id` `TX3LPaxmHKxFdv7VOQHJ` (Liam), `model_id` `eleven_v4`, `generations_count` 1
  - texto = a tag `[curious]` ou `[excited]` + as 6 frases numa linha só
- Nunca repita a chamada para "tentar de novo", porque cada chamada cobra outra geração.
- Pegue os `content_url` e os `duration_secs` com `creative_get_flow_run_status`.
- Tente baixar cada MP3 com `curl -fsSL "<content_url>" -o noite/<key>/<key>.mp3`.
- **Se o download falhar** (a rede do Claude bloqueia `elevenlabsusercontent.com` enquanto o dono não liberar esse domínio nas configurações):
  - Termine as etapas 5 e 6 com o áudio provisório.
  - Mande ao dono uma mensagem curta com o link do flow, os temas e a duração de cada narração. Peça para ele baixar os 3 MP3 e anexar nesta conversa.
  - Quando os arquivos chegarem, identifique cada um pela duração (`ffprobe` contra `duration_secs`) e continue da etapa 6.

## 5. Animador: montar as cenas (arte v2, obrigatório)
Para cada vídeo, crie a pasta `noite/<key>/` com dois arquivos:
- `<key>.json` com `key`, `title` (pergunta curta com `<span>` na parte de destaque), `palette` (`[escuro, médio, [3 cores de brilho]]`), `sentences` (as 6 frases, idênticas à narração) e `keys` (palavras que ficam amarelas na legenda).
- `part.js` com `SCENES.<key> = [ ... ]`: **uma cena por frase**, cada uma com `build()` e, se precisar, `update(lt, r, cue)`.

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
- Depois renderize, no máximo 2 vídeos ao mesmo tempo:
  - de `noite/<key>`, rode `python3 <repo>/engine/render.py <key>.json <key>.mp3 /home/claude/out/duvida_cabeluda_<key>.mp4`
  - cada vídeo leva cerca de 2 a 3 minutos
- Confira com `ffprobe` que o vídeo tem 1080×1920 e a duração da narração.

## 7. Publicar
- Copie os MP4 para `videos/` no repositório e acrescente os 3 temas em `temas.md`. Também copie `noite/<key>/` para `exemplos/<key>/`, mas só o `part.js` e o `<key>.json`.
- Faça um commit só, com a mensagem `Madrugada <data>: <tema1>, <tema2>, <tema3>`, e dê push com `git -c push.negotiate=true push origin main`.
- Link de cada vídeo: `https://raw.githubusercontent.com/escolhauteis-source/duvidacabeluda-videos/main/videos/duvida_cabeluda_<key>.mp4`
- No Buffer, faça um `create_post` por vídeo e por canal, com `schedulingType` `automatic`, `mode` `customScheduled` e `dueAt` às `11:30:00-03:00`, `17:00:00-03:00` e `19:00:00-03:00` (um vídeo em cada horário), no **primeiro dia, a partir de hoje, que ainda não tenha nenhum post agendado** no Buffer (veja com `list_posts`). Assim nunca saem dois vídeos no mesmo horário, e se houver fila os novos vão para o dia seguinte.
  - Instagram `6b0c8fde8541f09ecbea1717`: `metadata.instagram = {type: "reel", shouldShareToFeed: true, isAiGenerated: true}`
  - TikTok `6b0c90548541f09ecbea1a15`: `metadata.tiktok = {title: <pergunta>, isAiGenerated: true}`
  - Facebook `6b0c90348541f09ecbea1940`: `metadata.facebook = {type: "reel"}`
- Legendas:
  - Instagram e Facebook: pergunta-gancho com emoji, 2 ou 3 linhas com o fato mais surpreendente, o CTA, e as hashtags `#curiosidades #vocesabia #duvidacabeluda` + 2 a 3 do tema.
  - TikTok: 1 linha curta + CTA + 5 hashtags.

## 8. Relatório
Termine com uma mensagem curta ao dono:
- os 3 temas e os horários agendados;
- os créditos do ElevenLabs que sobraram;
- quantos posts estão agendados por canal;
- qualquer problema que tenha acontecido.

Sem jargão técnico.
