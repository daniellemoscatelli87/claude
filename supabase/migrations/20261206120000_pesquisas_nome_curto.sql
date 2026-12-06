-- Nome curto da pesquisa: o título da página da pesquisa na área restrita segue a regra do cabeçalho do design system
-- (até cerca de 40 caracteres, de 1 a 4 palavras). O nome completo continua em `titulo` e vai para a descrição.
alter table public.pesquisas add column if not exists nome_curto text
  check (nome_curto is null or char_length(nome_curto) between 1 and 40);

update public.pesquisas set nome_curto = 'Moda em Curitiba' where slug = 'moda-curitiba';
