
# 📋 Requisitos do Sistema – PROEXAE

Este documento descreve os **Requisitos Funcionais (RF)** e **Requisitos Não Funcionais (RNF)** do sistema de gestão de projetos de extensão da **PROEXAE/UEMA**.

---

## 🔹 Requisitos Funcionais (RF)

| Código | Requisito Funcional | Descrição |
|------|---------------------|-----------|
| RF01 | Cadastro de usuários | O sistema deve permitir o cadastro e autenticação de usuários por perfis (Administrador, Servidor, Docente, Discente, Visitante). |
| RF02 | Login institucional | O acesso deve ser feito via credenciais institucionais (e-mail UEMA) ou outro método validado pela PROEXAE. |
| RF03 | Gerenciamento de projetos | Permitir o cadastro, edição, exclusão e consulta de projetos de extensão. |
| RF04 | Aprovação de projetos | O sistema deve permitir que gestores aprovem, rejeitem ou solicitem ajustes em projetos submetidos. |
| RF05 | Anexar documentos | Usuários devem poder anexar arquivos (PDF, DOCX, imagens) aos projetos. |
| RF06 | Repositório público de projetos | Criar uma área pública para consulta dos projetos aprovados, com filtros por curso, área temática e campus. |
| RF07 | Geração de relatórios | O sistema deve gerar relatórios automáticos de projetos por ano, status, coordenador e campus. |
| RF08 | Integração com IA | Implementar um módulo de inteligência artificial via engenharia de prompt para buscar e organizar documentos do repositório. |
| RF09 | Gerenciamento de usuários e permissões | O administrador poderá definir níveis de acesso (visualização, edição, aprovação). |
| RF10 | Notificações automáticas | O sistema deve enviar notificações (e-mail ou push) sobre aprovação, pendências e prazos. |
| RF11 | Painel administrativo | Exibir dashboards com métricas de extensão, número de projetos e status das submissões. |
| RF12 | Histórico de alterações | Registrar logs de modificações e versões dos projetos. |
| RF13 | Busca avançada | Permitir pesquisa por palavras-chave, autores, temas e unidades. |
| RF14 | Exportação de dados | Permitir exportar relatórios e listas em formatos CSV e PDF. |
| RF15 | Manual e ajuda interativa | Incluir uma seção de ajuda ou tutorial interativo para orientar os usuários. |

---

## 🔹 Requisitos Não Funcionais (RNF)

| Código | Requisito Não Funcional | Descrição |
|------|-------------------------|-----------|
| RNF01 | Desempenho | O sistema deve responder às solicitações em até 3 segundos em condições normais de uso. |
| RNF02 | Disponibilidade | O sistema deve permanecer disponível 24h/dia, 7 dias por semana, com mínimo de 98% de uptime. |
| RNF03 | Segurança | Todos os dados devem ser transmitidos via HTTPS e armazenados de forma criptografada. |
| RNF04 | Escalabilidade | O sistema deve suportar crescimento de usuários e dados sem perda de desempenho. |
| RNF05 | Usabilidade | A interface deve seguir princípios de UX/UI, sendo intuitiva e compatível com dispositivos móveis e desktops. |
| RNF06 | Portabilidade | O sistema deve ser compatível com navegadores modernos e disponível como PWA (Progressive Web App). |
| RNF07 | Manutenibilidade | O código deve ser modular, documentado e versionado em GitHub. |
| RNF08 | Compatibilidade | O backend deve seguir padrões RESTful e permitir integração com sistemas institucionais futuros. |
| RNF09 | Confiabilidade | O sistema deve garantir a integridade dos dados em caso de falhas e possuir backup automático diário. |
| RNF10 | Acessibilidade | Deve estar em conformidade com as diretrizes WCAG 2.1, garantindo acesso a pessoas com deficiência. |
| RNF11 | Treinamento | O sistema deve incluir documentação técnica e manual de uso para usuários finais. |
| RNF12 | Privacidade e LGPD | O sistema deve seguir a LGPD (Lei nº 13.709/2018), garantindo consentimento e proteção dos dados pessoais. |
