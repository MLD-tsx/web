import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]


class WeddingAppScaffoldTests(unittest.TestCase):
    def test_required_files_exist(self):
        required = [
            'package.json',
            'README.md',
            'prisma/schema.prisma',
            'prisma/seed.ts',
            'app/page.tsx',
            'app/admin/page.tsx',
            'app/admin/actions.ts',
            'app/api/public/route.ts',
            'app/api/rsvp/route.ts',
            'app/api/wishes/route.ts',
            'app/api/guest-by-facebook/[facebookId]/route.ts',
            'lib/validators.ts'
        ]
        for rel in required:
            with self.subTest(path=rel):
                self.assertTrue((ROOT / rel).exists(), f'Missing required file: {rel}')

    def test_prisma_models_cover_mindmap_domains(self):
        schema = (ROOT / 'prisma/schema.prisma').read_text(encoding='utf-8')
        for model in ['CoupleProfile', 'Photo', 'Guest', 'Wish', 'Expense']:
            with self.subTest(model=model):
                self.assertIn(f'model {model}', schema)

    def test_api_routes_export_post_or_get(self):
        checks = {
            'app/api/public/route.ts': 'export async function GET()',
            'app/api/rsvp/route.ts': 'export async function POST(request: Request)',
            'app/api/wishes/route.ts': 'export async function POST(request: Request)',
            'app/api/guest-by-facebook/[facebookId]/route.ts': 'export async function GET(_: Request'
        }
        for rel, marker in checks.items():
            with self.subTest(route=rel):
                content = (ROOT / rel).read_text(encoding='utf-8')
                self.assertIn(marker, content)

    def test_personalized_invitation_support_present(self):
        homepage = (ROOT / 'app/page.tsx').read_text(encoding='utf-8')
        self.assertIn('searchParams', homepage)
        self.assertIn('guestInvite', homepage)
        self.assertIn('?fb=', homepage)

    def test_validation_rules_present(self):
        validators = (ROOT / 'lib/validators.ts').read_text(encoding='utf-8')
        self.assertIn('rsvpSchema', validators)
        self.assertIn('wishSchema', validators)
        self.assertIn('z.string().min(2).max(80)', validators)


if __name__ == '__main__':
    unittest.main()
