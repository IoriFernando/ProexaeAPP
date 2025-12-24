# Diagrama de Casos de Uso – Sistema PROEXAE UEMA

## Atores do Sistema

### ADMINISTRADOR
- Gerenciar usuários (CRUD)
- Configurar sistema
- Gerar relatórios gerenciais
- Definir permissões

### SERVIDOR PROEXAE
- Cadastrar editais
- Aprovar/rejeitar projetos (RF04)
- Monitorar projetos
- Gerar relatórios setoriais (RF07)

### DOCENTE
- Cadastrar projetos (RF03)
- Anexar documentos (RF05)
- Acompanhar projetos
- Enviar relatórios

### DISCENTE
- Participar de projetos
- Consultar projetos disponíveis
- Registrar atividades

### VISITANTE
- Consultar repositório público (RF06)
- Buscar projetos (RF13)

---

## Módulos Funcionais

### Módulo de Projetos
- Submeter projeto
- Acompanhar status
- Upload de documentos
- Consultar histórico

### Módulo de Aprovação
- Fluxo de análise
- Solicitar ajustes
- Aprovação final

### Módulo de Relatórios
- Gerar relatórios automáticos
- Exportar dados (RF14)
- Dashboard estatístico

### Módulo de Inteligência Artificial
- Busca inteligente (RF08)
- Organização automática de projetos
- Sugestões de categorização

### Módulo de Notificações
- Alertas de prazos (RF10)
- Atualizações de status de aprovação
- Mensagens internas

---

## Observações

- O sistema é baseado em controle de acesso por perfil de usuário.
- Cada ator possui permissões específicas conforme definido pelo administrador.
- Os módulos são integrados para garantir rastreabilidade, transparência e eficiência na gestão dos projetos de extensão.
