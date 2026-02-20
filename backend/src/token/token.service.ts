import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import * as https from 'https';

@Injectable()
export class TokenService {
    // Agente que ignora verificación SSL solo para peticiones a Shalom
    private readonly httpsAgent = new https.Agent({ rejectUnauthorized: false });

    async getToken(urlToken: string): Promise<string> {
        try {
            const response = await axios.get(urlToken, {
                httpsAgent: this.httpsAgent,
                responseType: 'text',
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                },
            });

            return response.data;
        } catch (error) {
            throw new HttpException(
                `No se pudo conectar al servidor de tokens: ${error.message}`,
                HttpStatus.BAD_GATEWAY,
            );
        }
    }

    findToken(html: string): string {
        const regex = /<input\s+type="hidden"\s+name="_token"\s+value="([^"]+)"/;
        const match = html.match(regex);

        if (match && match[1]) {
            return match[1];
        } else {
            return 'No se encontro el token';
        }
    }
}
