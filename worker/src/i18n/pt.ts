import { LocaleMessages } from "./type";

const messages: LocaleMessages = {
    CustomAuthPasswordMsg: "Você ativou a senha do site privado, por favor forneça a senha",
    UserTokenExpiredMsg: "Seu token expirou, por favor faça login novamente",
    UserAcceesTokenExpiredMsg: "Seu token de acesso expirou, por favor atualize a página",
    UserRoleIsNotAdminMsg: "Sua função de usuário não é de administrador, sem acesso a esta página",
    NeedAdminPasswordMsg: "Você precisa fornecer a senha de administrador para acessar esta página",

    KVNotAvailableMsg: "KV não está disponível, por favor entre em contato com o administrador",
    DBNotAvailableMsg: "DB não está disponível, por favor entre em contato com o administrador",
    JWTSecretNotSetMsg: "JWT_SECRET não está definido, por favor entre em contato com o administrador",
    WebhookNotEnabledMsg: "Webhook não está habilitado, por favor entre em contato com o administrador",
    DomainsNotSetMsg: "Os domínios não estão configurados, por favor entre em contato com o administrador",

    TurnstileCheckFailedMsg: "Falha na verificação humana",
    NewAddressDisabledMsg: "A criação de novo endereço está desabilitada, por favor entre em contato com o administrador",
    NewAddressAnonymousDisabledMsg: "A criação de novo endereço para usuário anônimo está desabilitada, por favor entre em contato com o administrador",
    FailedCreateAddressMsg: "Falha ao criar endereço",
    InvalidAddressMsg: "Endereço inválido",
    InvalidAddressCredentialMsg: "Credencial de endereço inválida",
    UserDeleteEmailDisabledMsg: "A exclusão de endereço/e-mail pelo usuário está desabilitada, por favor entre em contato com o administrador",

    UserNotFoundMsg: "Usuário não encontrado",
    UserAlreadyExistsMsg: "Usuário já existe, por favor faça login",
    FailedToRegisterMsg: "Falha ao registrar",
    UserRegistrationDisabledMsg: "O registro de usuário está desabilitado, por favor entre em contato com o administrador",
    UserMailDomainMustInMsg: "O domínio de e-mail do usuário deve estar nesta lista",
    UserEmailNotMatchRegexMsg: "O formato do endereço de e-mail não corresponde ao padrão exigido",
    InvalidVerifyCodeMsg: "Código de verificação inválido",
    InvalidEmailOrPasswordMsg: "E-mail ou senha inválidos",
    VerifyMailSenderNotSetMsg: "O endereço de envio do e-mail de verificação não está definido, por favor entre em contato com o administrador",
    CodeAlreadySentMsg: "Código já enviado, por favor aguarde",
    InvalidUserDefaultRoleMsg: "Função padrão de usuário inválida, por favor entre em contato com o administrador",
    FailedUpdateUserDefaultRoleMsg: "Falha ao atualizar a função padrão do usuário, por favor entre em contato com o administrador",

    Oauth2ClientIDNotFoundMsg: "O ID do cliente Oauth2 não está definido, por favor entre em contato com o administrador",
    Oauth2CliendIDOrCodeMissingMsg: "O ID do cliente Oauth2 ou o código está ausente",
    Oauth2FailedGetUserInfoMsg: "Falha ao obter informações do usuário do provedor Oauth2",
    Oauth2FailedGetAccessTokenMsg: "Falha ao obter o token de acesso do provedor Oauth2",
    Oauth2FailedGetUserEmailMsg: "Falha ao obter o e-mail do usuário do provedor Oauth2",

    PasswordChangeDisabledMsg: "A alteração de senha está desabilitada",
    NewPasswordRequiredMsg: "A nova senha é obrigatória",
    InvalidAddressTokenMsg: "Token de endereço inválido",
    FailedUpdatePasswordMsg: "Falha ao atualizar a senha",
    PasswordLoginDisabledMsg: "O login por senha está desabilitado",
    EmailPasswordRequiredMsg: "E-mail e senha são obrigatórios",
    AddressNotFoundMsg: "Endereço não encontrado",

    // Common messages (merged similar ones)
    OperationFailedMsg: "Operação falhou",
    RequiredFieldMsg: "Campo obrigatório ausente",
    InvalidInputMsg: "Entrada inválida",

    // Address related
    NameTooShortMsg: "O nome é muito curto",
    NameTooLongMsg: "O nome é muito longo",
    InvalidDomainMsg: "Domínio inválido",
    RandomSubdomainNotAllowedMsg: "Subdomínio aleatório não está habilitado para este domínio",
    AddressAlreadyExistsMsg: "O endereço já existe",
    MaxAddressCountReachedMsg: "Número máximo de endereços atingido",
    AddressNotBindedMsg: "O endereço não está vinculado",
    AddressAlreadyBindedMsg: "O endereço já está vinculado, por favor desvincule primeiro",
    TargetUserNotFoundMsg: "Usuário de destino não encontrado",

    // Send mail related
    NoBalanceMsg: "Sem saldo",
    AddressBlockedMsg: "O endereço está bloqueado",
    SubjectEmptyMsg: "O assunto está vazio",
    ContentEmptyMsg: "O conteúdo está vazio",
    AlreadyRequestedMsg: "Já solicitado",
    EnableResendOrSmtpMsg: "Por favor habilite SMTP para este domínio",
    EnableResendOrSmtpOrSendMailMsg: "Por favor habilite SMTP ou SEND_MAIL para este domínio",
    ServerSendMailDailyLimitMsg: "A cota diária de envio do servidor foi atingida",
    ServerSendMailMonthlyLimitMsg: "A cota mensal de envio do servidor foi atingida",
    InvalidToMailMsg: "Endereço do destinatário inválido",

    // Admin related
    InvalidAddressIdMsg: "address_id inválido",
    EnableKVMsg: "Por favor habilite o KV primeiro",
    EnableSendMailMsg: "Por favor habilite o SEND_MAIL primeiro",
    EnableSendMailForDomainMsg: "Por favor habilite o SEND_MAIL para este domínio primeiro",
    InvalidCleanupConfigMsg: "cleanType ou cleanDays inválido",
    InvalidCleanTypeMsg: "cleanType inválido",
    EnableKVForMailVerifyMsg: "Por favor habilite o KV primeiro se quiser ativar a verificação de e-mail",
    VerifyMailDomainInvalidMsg: "O domínio do VerifyMailSender deve estar em",
    InvalidMaxAddressCountMsg: "maxAddressCount inválido",
    FailedDeleteUserMsg: "Falha ao excluir usuário",
    InvalidUserIdMsg: "user_id inválido",
    InvalidRoleTextMsg: "role_text inválido",

    // SQL validation
    SqlEmptyMsg: "A instrução SQL está vazia",
    SqlTooLongMsg: "A instrução SQL é muito longa (máximo de 1000 caracteres)",
    SqlOnlyDeleteMsg: "Somente instruções DELETE são permitidas",
    SqlSingleStatementMsg: "Somente uma única instrução SQL é permitida",
    SqlNoCommentsMsg: "Comentários SQL não são permitidos",

    // Passkey related
    InvalidPasskeyNameMsg: "Nome de passkey inválido",
    PasskeyNotFoundMsg: "Passkey não encontrada",
    AuthenticationFailedMsg: "Falha na autenticação",
    RegistrationFailedMsg: "Falha no registro",

    // Auto reply related
    AutoReplyDisabledMsg: "A resposta automática está desabilitada",
    InvalidAutoReplyMsg: "Assunto ou mensagem inválidos",
    SubjectOrMessageTooLongMsg: "O assunto ou a mensagem é muito longo",

    // Bind address related
    NoAddressOrUserTokenMsg: "Sem endereço ou token de usuário",
    InvalidAddressOrUserTokenMsg: "Endereço ou token de usuário inválido",

    // Pagination related
    InvalidLimitMsg: "limit inválido",
    InvalidOffsetMsg: "offset inválido",

    // Clear inbox/sent items related
    FailedClearInboxMsg: "Falha ao limpar a caixa de entrada",
    FailedClearSentItemsMsg: "Falha ao limpar os itens enviados",

    // Webhook related
    WebhookNotAllowedForUserMsg: "As configurações de Webhook não são permitidas para este usuário",

    // IP blacklist related
    InvalidIpBlacklistSettingMsg: "Configuração de lista negra de IP inválida",
    BlacklistExceedsMaxSizeMsg: "A lista negra excede o tamanho máximo",
}

export default messages;
