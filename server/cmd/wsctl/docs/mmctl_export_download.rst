.. _wsctl_export_download:

wsctl export download
---------------------

Download export files

Synopsis
~~~~~~~~


Download export files

::

  wsctl export download [exportname] [filepath] [flags]

Examples
~~~~~~~~

::

    # you can indicate the name of the export and its destination path
    $ wsctl export download samplename sample_export.zip

    # or if you only indicate the name, the path would match it
    $ wsctl export download sample_export.zip

Options
~~~~~~~

::

  -h, --help[=true|false]   help for download
      --num-retries int     Number of retries to do to resume a download. (default 5)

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

* `wsctl export <wsctl_export.rst>`_ 	 - Management of exports

