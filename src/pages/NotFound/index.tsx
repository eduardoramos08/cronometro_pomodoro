import { Container } from "../../components/Components";
import { MainTemplate } from "../../template/MainTemplates";

export function NotFound() {
    return (
        <MainTemplate>
            <Container>
                <h1>Página Não Encontrada</h1>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec auctor, nisl eget ultricies lacinia, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc. Donec auctor, nisl eget ultricies lacinia, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc.
                </p>
            </Container>
        </MainTemplate>
    );
}