.. _wsctl_import:

wsctl import
------------

Management of imports

Synopsis
~~~~~~~~


Management of imports

Options
~~~~~~~

::

  -h, --help[=true|false]   help for import

Options inherited from parent commands
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

::

      --config string                             path to the configuration file (default "$XDG_CONFIG_HOME/wsctl/config")
      --disable-pager[=true|false]                disables paged output
      --insecure-sha1-intermediate[=true|false]   allows to use insecure TLS protocols, such as SHA-1
      --insecure-tls-version[=true|false]         allows to use TLS versions 1.0 and 1.1
      --json[=true|false]                         the output format will be in json format
      --local[=true|false]                        allows communicating with the server through a unix socket
      --quiet[=true|false]                        prevent wsctl to generate output for the commands
      --strict[=true|false]                       will only run commands if the wsctl version matches the server one
      --suppress-warnings[=true|false]            disables printing warning messages

SEE ALSO
~~~~~~~~

* `wsctl <wsctl.rst>`_ 	 - Remote client for the Open Source, self-hosted Slack-alternative
* `wsctl import delete <wsctl_import_delete.rst>`_ 	 - Delete an import file
* `wsctl import job <wsctl_import_job.rst>`_ 	 - List and show import jobs
* `wsctl import list <wsctl_import_list.rst>`_ 	 - List import files
* `wsctl import process <wsctl_import_process.rst>`_ 	 - Start an import job
* `wsctl import upload <wsctl_import_upload.rst>`_ 	 - Upload import files
* `wsctl import validate <wsctl_import_validate.rst>`_ 	 - Validate an import file

