import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSqlDatawarehouseuseractivitiesApi implements ICredentialType {
        name = 'N8nDevAzureSqlDatawarehouseuseractivitiesApi';

        displayName = 'Azure SQL Datawarehouseuseractivities API';

        icon: Icon = { light: 'file:../nodes/AzureSqlDatawarehouseuseractivities/azure-sql-datawarehouseuseractivities.png', dark: 'file:../nodes/AzureSqlDatawarehouseuseractivities/azure-sql-datawarehouseuseractivities.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure SQL Datawarehouseuseractivities API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
