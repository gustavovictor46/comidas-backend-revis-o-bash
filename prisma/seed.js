import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.deleteMany();

    await prisma.food.createMany({
        data: [
            {
                name: 'Feijoada Completa',
                description:
                    'Arroz branco, feijão preto com carnes selecionadas, farofa, couve refogada e fatias de laranja',
                price: 48.0,
                category: 'Prato principal',
                available: true,
            },
            {
                name: 'Suco de Limão com Hortelã',
                description:
                    'Suco natural de limão siciliano batido com folhas frescas de hortelã e gelo',
                price: 12.0,
                category: 'Bebida',
                available: true,
            },
            {
                name: 'Coxinha Gourmet',
                description:
                    'Porção com 6 mini coxinhas de frango com catupiry, massa de batata e empanamento crocante',
                price: 22.0,
                category: 'Entrada',
                available: true,
            },
            {
                name: 'Strogonoff de Frango',
                description: 'Arroz, Frango, Molho de Strogonoff, Batata Palha, Champignon',
                price: 35.0,
                category: 'Prato principal',
                available: true,
            },
            {
                name: 'Banoffe',
                description: 'Torta Britânica de bananas, chantilly e uma calda espessa de caramelo, massa folhada, biscoitos triturados de manteiga',
                price: 15.0,
                category: 'Sobremesa',
                available: false,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
