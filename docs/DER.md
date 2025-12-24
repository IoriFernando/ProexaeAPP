# Diagrama Entidade–Relacionamento (DER)

## 1. Entidades do Sistema

### USUÁRIOS
- PK: id_usuario
- Atributos: matricula, email, senha_hash, nome_completo, tipo_usuario, setor, campus, telefone, ativo, data_cadastro, data_ultimo_acesso

### PROJETOS
- PK: id_projeto
- FK: id_coordenador → usuarios.id_usuario

### EQUIPE_PROJETOS
- PK: id_equipe
- FK: id_projeto → projetos.id_projeto
- FK: id_usuario → usuarios.id_usuario

### DOCUMENTOS
- PK: id_documento
- FK: id_projeto → projetos.id_projeto
- FK: id_usuario → usuarios.id_usuario

### ETAPAS_APROVACAO
- PK: id_etapa
- FK: id_projeto → projetos.id_projeto
- FK: responsavel → usuarios.id_usuario

### RELATORIOS
- PK: id_relatorio
- FK: id_projeto → projetos.id_projeto
- FK: id_usuario_envio → usuarios.id_usuario

### NOTIFICACOES
- PK: id_notificacao
- FK: id_usuario → usuarios.id_usuario

### LOGS_ATIVIDADES
- PK: id_log
- FK: id_usuario → usuarios.id_usuario

### PERMISSOES
- PK: id_permissao
