# Provas do leitor de save (JSAV) — feitas por nós, sem tabela de terceiros

Método: dois saves do mesmo jogador, extraídos localmente para JSAV (SARC0000 = 30,7% da história; SARC0015 = 39,6%).
No bloco de estatísticas `0x0635cbd9`, tabela de decimais `0x0d49085d`, as 36 entradas do grupo `103` são percentuais das linhas do checklist.
Uma posição vira linha nomeada só quando: (1) o % × total da linha dá número inteiro nos DOIS saves; (2) o valor no save mais novo bate com o número do estudo (Save Garage/ViceHex não foram consultados como código, só os números finais do estudo).

| Posição | Linha | Total | Save 30,7% | Save 39,6% | Estudo |
|---|---|---|---|---|---|
| 1330 | História (%) | — | 30.69 | 39.60 | 39,6 |
| 2588 | Geral (%) | — | 18.61 | 26.37 | 26,37 |
| 1934 | Operações de gangue | 39 | 2.00 | 5.00 |5/39 |
| 2146 | Stick ups | 50 | 0.00 | 6.00 |6/50 |
| 2528 | Smash 'n' grabs | 34 | 0.00 | 1.00 |1/34 |
| 972 | Meditação | 15 | 1.00 | 3.00 |3/15 |
| 1421 | Revistas e livros | 30 | 4.00 | 10.00 |10/30 |
| 2058 | Estilos | 70 | 0.00 | 4.00 |4/70 |
| 1190 | Corridas | 30 | 0.00 | 1.00 |1/30 |
| 2922 | Saltos | 300 | 2.00 | 3.00 |3/300 |
| 988 | Desafios | 70 | 3.00 | 6.00 |6/70 |
| 272 | Veículos (base) | 200 | 50.00 | 119.00 |119/200 |
| 1074 | Armas | 50 | 15.00 | 23.00 |23/50 |
| 410 | Animais | 100 | 6.00 | 13.00 |13/100 |
| 2524 | WAiNK | 100 | 0.00 | 1.00 |1/100 |
| 1615 | Descobertas subaquáticas | 33 | 2.00 | 2.00 |2/33 |
| 1503 | Videogames | 4 | 2.00 | 2.00 |2/4 |

Não provadas (ficam fora do relatório): tarefas opcionais (o estudo diz 43/100, mas nenhuma entrada vale 43%; a mais próxima é 42,57%), roubos a cofres (0/8: há várias entradas em zero, não dá para separar) e as outras linhas sem valor conhecido.
Os saves reais NÃO estão no repositório; os testes usam `tests/fixtures/gerar_saves.py` (sintético).

## Conferência na leitura
A cada leitura o app refaz a prova: cada linha nomeada precisa dar número inteiro (tolerância 0,02). Se não der, nada do relatório aparece.

## Etapa 3 (ASAV criptografado) — bloqueada
O conteúdo do ASAV é AES-256-CTR com chave white-box. Os bytes do arquivo não revelam a chave; ela só existe no codec do alfizari (sem licença) e nas ferramentas GPL que o usam. Sem permissão por escrito do autor, o Rota 100% não descriptografa ASAV: o jogador gera o JSAV na própria máquina (guia na tela). Os JSAV usados nas provas foram gerados fora do repositório.
