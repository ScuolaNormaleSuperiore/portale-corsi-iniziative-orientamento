/**
* file autogenerato per importare tutti i modelli js necessari all'applicazione vue frontend
* viene generato utilizzando il file models.json per importare tutti i modelli necessari
**/

import cs from 'cupparis-primevue';

//IMPORT START
import ModelCupparisEntity from './ModelCupparisEntity.js';
import ModelUser from './ModelUser.js';
import ModelQueue from './ModelQueue.js';
import ModelCandidato from './ModelCandidato.js';
import ModelCandidatoCorso from './ModelCandidatoCorso.js';
import ModelCandidatoVoti from './ModelCandidatoVoti.js';
//IMPORT END


//INSTALL START
		cs.CrudVars.modelConfs.ModelQueue = ModelQueue;
        cs.CrudVars.modelConfs.ModelCupparisEntity = ModelCupparisEntity;
        cs.CrudVars.modelConfs.ModelUser = ModelUser;
        cs.CrudVars.modelConfs.ModelCandidato = ModelCandidato;
        cs.CrudVars.modelConfs.ModelCandidatoCorso = ModelCandidatoCorso;
        cs.CrudVars.modelConfs.ModelCandidatoVoti = ModelCandidatoVoti;
//INSTALL END

