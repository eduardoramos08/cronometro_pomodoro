import { Container } from "../../components/Components";
import { CountDown } from "../../components/CountDown";
import { MainForm } from "../../components/MainForm";
import {MainTemplate} from "../../template/MainTemplates"

export function Home() {
    return (
        <MainTemplate>
            <Container>
                <CountDown/>
            </Container>

            <Container>
                <MainForm/>
            </Container>

        </MainTemplate>
    );

}
