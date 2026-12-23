-- Hanya untuk proyek prototipe: 12 konten demonstrasi, tanpa data pribadi.
-- published_at adalah waktu memasukkan data contoh, bukan tanggal peristiwa nyata.
-- Baris yang sudah ada tidak ditimpa. Jalankan setelah migrasi.
begin;
insert into public.posts (locale, kind, slug, title, summary, body, status, published_at)
values
  ('tet', 'news', 'contoh-berita-kampus', 'Ezemplu notísia kampus', 'Ezemplu badak atu hatudu notísia iha protótipu.', 'Testu ida-ne''e konteúdu demonstrasaun ba pájina notísia.

Títulu, data no konteúdu ofisiál sei hatama depois konfirmasaun no aprovasaun husi ISC.', 'published', now()),
  ('tet', 'news', 'contoh-informasi-akademik', 'Ezemplu informasaun akadémika', 'Ezemplu pájina informasaun ba komunidade akadémika.', 'Pájina ida-ne''e hatudu oinsá atu lee notísia iha Tetun no Portugés.

La iha kalendáriu, propina ka instrusaun ofisiál iha ezemplu ida-ne''e. Informasaun sira-ne''e hein konfirmasaun husi ISC.', 'published', now()),
  ('tet', 'announcement', 'contoh-pengumuman-akademik', 'Ezemplu avizu akadémiku', 'Ezemplu atu hatudu informasaun akadémika iha protótipu.', 'Pájina ida-ne''e demonstra oinsá atu publika avizu iha Tetun no Portugés.

Data, rekizitu no instrusaun ofisiál: [ISI]. Konfirma informasaun ho ISC antes halo asaun.', 'published', now()),
  ('tet', 'announcement', 'contoh-informasi-pendaftaran', 'Ezemplu avizu inscrisaun', 'Ezemplu avizu inscrisaun, la''ós abertura kandidatura reál.', 'Avizu ida-ne''e la deklara katak kandidatura loke no la hatudu prazu reál.

Kalendáriu, propina no kanál ofisiál kandidatura: [ISI]. Hein konfirmasaun husi ISC.', 'published', now()),
  ('tet', 'activity', 'contoh-diskusi-mahasiswa', 'Ezemplu diskusaun estudante', 'Ezemplu pájina atividade atu fahe ideia entre estudante.', 'Konteúdu ida-ne''e demonstra pájina atividade asosiasaun estudante. La iha eventu reál ne''ebé anunsia iha ne''e.

Tema, data, fatin no organizadór: [ISI]. Konfirma informasaun ho ISC antes partisipa.', 'published', now()),
  ('tet', 'activity', 'contoh-kegiatan-komunitas', 'Ezemplu atividade komunidade', 'Ezemplu pájina atividade estudante ho komunidade.', 'Pájina ida-ne''e ba demonstrasaun de''it, la''ós relatóriu atividade ne''ebé akontese ona.

Objetivu, partisipante, data no fatin: [ISI]. Informasaun ofisiál hein konfirmasaun husi ISC.', 'published', now()),
  ('pt', 'news', 'contoh-berita-kampus', 'Exemplo de notícia do campus', 'Um exemplo breve de apresentação de notícias no protótipo.', 'Este texto é conteúdo de demonstração para a página de notícias.

O título, a data e o conteúdo oficial serão introduzidos após confirmação e aprovação pelo ISC.', 'published', now()),
  ('pt', 'news', 'contoh-informasi-akademik', 'Exemplo de informação académica', 'Uma página de exemplo para informação destinada à comunidade académica.', 'Esta página demonstra a leitura de uma notícia em tétum e português.

Este exemplo não contém calendário, propinas ou instruções oficiais. Estas informações aguardam confirmação pelo ISC.', 'published', now()),
  ('pt', 'announcement', 'contoh-pengumuman-akademik', 'Exemplo de aviso académico', 'Um exemplo de apresentação de informação académica no protótipo.', 'Esta página demonstra a publicação de avisos em tétum e português.

Datas, requisitos e instruções oficiais: [ISI]. Confirme a informação com o ISC antes de tomar qualquer decisão.', 'published', now()),
  ('pt', 'announcement', 'contoh-informasi-pendaftaran', 'Exemplo de aviso de admissão', 'Um exemplo de aviso de admissão, sem abertura real de candidaturas.', 'Este aviso não declara a abertura de candidaturas e não apresenta um prazo real.

Calendário, propinas e canal oficial de candidatura: [ISI]. Estas informações aguardam confirmação pelo ISC.', 'published', now()),
  ('pt', 'activity', 'contoh-diskusi-mahasiswa', 'Exemplo de debate estudantil', 'Uma página de exemplo para uma atividade de partilha de ideias entre estudantes.', 'Este conteúdo demonstra uma página de atividade de uma associação de estudantes. Não anuncia um evento real.

Tema, data, local e organização: [ISI]. Confirme a informação com o ISC antes de participar.', 'published', now()),
  ('pt', 'activity', 'contoh-kegiatan-komunitas', 'Exemplo de atividade comunitária', 'Uma página de exemplo para uma atividade de estudantes com a comunidade.', 'Esta página serve apenas de demonstração e não é um relato de uma atividade realizada.

Objetivos, participantes, data e local: [ISI]. A informação oficial aguarda confirmação pelo ISC.', 'published', now())
on conflict (locale, slug) do nothing;
commit;
