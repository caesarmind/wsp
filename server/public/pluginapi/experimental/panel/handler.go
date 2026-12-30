package panel

import (
	"encoding/json"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/pkg/errors"

	"github.com/workspace/workspace/server/public/model"
	"github.com/workspace/workspace/server/public/pluginapi/experimental/common"
	"github.com/workspace/workspace/server/public/pluginapi/experimental/panel/settings"
)

type handler struct {
	panel Panel
}

func Init(r *mux.Router, panel Panel) {
	sh := &handler{
		panel: panel,
	}

	panelRouter := r.PathPrefix("/").Subrouter()
	panelRouter.HandleFunc(panel.URL(), sh.handleAction).Methods(http.MethodPost)
}

func (sh *handler) handleAction(w http.ResponseWriter, r *http.Request) {
	workspaceUserID := r.Header.Get("Workspace-User-ID")
	if workspaceUserID == "" {
		common.MessageAttachmentError(w, errors.New("Not authorized"))
		return
	}

	var request model.PostActionIntegrationRequest
	if err := json.NewDecoder(r.Body).Decode(&request); err != nil {
		common.MessageAttachmentError(w, errors.New("invalid request"))
		return
	}

	id, ok := request.Context[settings.ContextIDKey]
	if !ok {
		common.MessageAttachmentError(w, errors.New("missing setting id"))
		return
	}

	value, ok := request.Context[settings.ContextButtonValueKey]
	if !ok {
		value, ok = request.Context[settings.ContextOptionValueKey]
		if !ok {
			common.MessageAttachmentError(w, errors.New("valid key not found"))
			return
		}
	}

	idString, ok := id.(string)
	if !ok {
		common.MessageAttachmentError(w, errors.New("setting id is not a string"))
		return
	}

	err := sh.panel.Set(workspaceUserID, idString, value)
	if err != nil {
		common.MessageAttachmentError(w, errors.Wrap(err, "cannot save setting"))
		return
	}

	response := model.PostActionIntegrationResponse{}
	post, err := sh.panel.ToPost(workspaceUserID)
	if err == nil {
		response.Update = post
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(response)
}
