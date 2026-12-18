import { Router } from "express";
import { middlewareCadastroMedico } from "../middlewares/middleware_cadastro_medico";
import { middlewareEspecialidadeMedica } from "../middlewares/middleware_especialidade_medica";
import { middlewareCadastroProcedimento } from "../middlewares/middleware_cadastro_procedimento";
import { middlewareMedicoProcedimento } from "../middlewares/middleware_medico_procedimento";
import { middlewareConsultarProcedimento } from "../middlewares/middleware_consultar_procedimento";
import { controllerCastroMedico } from "../controllers/controller_cadastro_medico";
import { controllerEspecialidadeMedica } from "../controllers/controller_especialidade_medica";
import { controllerConsultarEspecialidade } from "../controllers/controller_consultar_especialidade";
import { controllerCadastroProcedimento } from "../controllers/controller_cadastro_procedimento";
import { controllerMedicoProcedimento } from "../controllers/controller_medico_procedimento";
import { controllerConsultarProcedimento } from "../controllers/controller_consultar_procedimento";

export const router = Router();

router.post("/especialidades", middlewareEspecialidadeMedica, controllerEspecialidadeMedica);
router.get("/especialidades", controllerConsultarEspecialidade);

router.post("/medicos/:especialidade_id", middlewareCadastroMedico, controllerCastroMedico);

router.post("/procedimentos/:especialidade_id", middlewareCadastroProcedimento, controllerCadastroProcedimento);
router.get("/procedimentos/:especialidade_id", middlewareConsultarProcedimento, controllerConsultarProcedimento);

router.post("/medicos_procedimentos/:medico_id/:procedimento_id", middlewareMedicoProcedimento, controllerMedicoProcedimento);